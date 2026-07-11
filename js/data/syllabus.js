/* KPPSC PMS syllabus — papers exactly as chosen by the candidate.
   Compulsory: English (Precis & Composition) 100, English Essay 100,
   General Knowledge 300 (Current Affairs 100, Everyday Science 100, Pakistan Studies 100),
   Islamiat 100, Viva Voce 300.
   Optional: Sociology 100, Physics 200, Computer Science 100,
   Psychology incl. Experimental Psychology 200. */

const SYLLABUS = [
  {
    id: "english-precis",
    name: "English (Précis & Composition)",
    group: "Compulsory",
    marks: 100,
    color: "#7C3AED",
    topics: [
      "Précis writing: technique, title selection, one-third rule",
      "Reading comprehension of unseen passages",
      "Grammar: tenses and sequence of tenses",
      "Grammar: articles, prepositions, conjunctions",
      "Direct & indirect speech",
      "Active & passive voice",
      "Sentence correction and common errors",
      "Vocabulary: synonyms and antonyms",
      "Idioms and phrasal verbs (high-frequency list)",
      "Pair of words / words often confused",
      "Punctuation and capitalization",
      "Expansion of a given passage / paragraph writing",
      "Translation practice (Urdu to English)",
      "Solved past papers: précis section",
      "Solved past papers: grammar & vocabulary sections"
    ]
  },
  {
    id: "english-essay",
    name: "English Essay",
    group: "Compulsory",
    marks: 100,
    topics: [
      "Essay structure: thesis, outline, paragraphs, conclusion",
      "Outlining practice: 15+ outlines on past-paper topics",
      "Argumentative technique: claims, evidence, counter-arguments",
      "Theme bank: democracy, governance and rule of law",
      "Theme bank: economy, poverty and development",
      "Theme bank: education, youth and unemployment",
      "Theme bank: science, technology and AI",
      "Theme bank: climate change, water and energy",
      "Theme bank: women empowerment and social justice",
      "Theme bank: terrorism, extremism and peace",
      "Quotation and statistics bank for essays",
      "Full timed essay practice #1–5 (3 hours each)",
      "Full timed essay practice #6–10",
      "Self/peer evaluation and rewriting of weak essays",
      "Common pitfalls: relevance, coherence, grammar under pressure"
    ]
  },
  {
    id: "current-affairs",
    name: "GK-I: Current Affairs",
    group: "Compulsory",
    marks: 100,
    topics: [
      "Constitutional and political developments in Pakistan",
      "Economy of Pakistan: budget, IMF program, inflation, CPEC",
      "Pakistan's foreign policy: India, China, USA, Afghanistan, Iran",
      "Middle East: Palestine issue and regional realignments",
      "Kashmir dispute: history and current status",
      "United Nations and its organs; reform debates",
      "OIC, SCO, SAARC, ECO and regional organizations",
      "Global economy: WTO, World Bank, IMF and debt issues",
      "Climate change diplomacy: COP summits, Pakistan's exposure",
      "Global conflicts and security (Ukraine, Middle East, Indo-Pacific)",
      "Nuclear politics and non-proliferation (NPT, CTBT)",
      "Terrorism, TTP and internal security of Pakistan",
      "Water politics: Indus Waters Treaty and dams",
      "Science & technology developments of the last two years",
      "Important reports, indices and rankings (HDI, corruption, press freedom)",
      "Monthly current-affairs digest reading habit (ongoing)"
    ]
  },
  {
    id: "everyday-science",
    name: "GK-II: Everyday Science",
    group: "Compulsory",
    marks: 100,
    topics: [
      "Nature of science: branches and scientific method",
      "Cell biology: cell structure, division, DNA and genetics",
      "Human body: circulatory and respiratory systems",
      "Human body: digestive, excretory and nervous systems",
      "Balanced diet, vitamins, minerals and deficiency diseases",
      "Microorganisms, common diseases and immunization",
      "Plants: photosynthesis, respiration, ecosystems",
      "Environment: pollution, ozone, greenhouse effect",
      "Matter: states, atomic structure, elements and compounds",
      "Everyday chemistry: acids, bases, salts, plastics, fertilizers",
      "Energy: forms, sources, renewable energy",
      "Heat, temperature and thermodynamics in daily life",
      "Light: reflection, refraction, lenses, optical instruments",
      "Sound: waves, hearing, ultrasound applications",
      "Electricity and magnetism in daily life",
      "The universe: solar system, stars, eclipses, satellites",
      "Earth: structure, atmosphere, weather and climate",
      "Modern technology: computers, telecom, lasers, GPS",
      "Famous scientists and landmark discoveries"
    ]
  },
  {
    id: "pak-studies",
    name: "GK-III: Pakistan Studies",
    group: "Compulsory",
    marks: 100,
    topics: [
      "Ideology of Pakistan and the Two-Nation Theory",
      "Reform movements: Shah Waliullah, Syed Ahmad Shaheed, Aligarh",
      "War of Independence 1857 and its aftermath",
      "Formation of Muslim League to Lucknow Pact (1906–1916)",
      "Khilafat Movement, Nehru Report, Allama Iqbal's Allahabad Address",
      "Pakistan Resolution 1940 to Independence 1947",
      "Quaid-e-Azam: life, leadership and vision",
      "Early problems of Pakistan (1947–1958)",
      "Constitutional development: 1956, 1962, 1973 constitutions",
      "Political history: 1958–1971, separation of East Pakistan",
      "Political history: 1971 to present, key amendments (8th, 18th)",
      "Geography: location, physical features, provinces, KP in focus",
      "Rivers, dams, barrages and water resources",
      "Agriculture: crops, irrigation, land reforms",
      "Industry, trade and natural resources (minerals, gas)",
      "Economy: challenges, remittances, exports, energy crisis",
      "Foreign policy of Pakistan: phases and determinants",
      "Culture, languages and heritage of Pakistan",
      "Khyber Pakhtunkhwa: history, merged districts, development"
    ]
  },
  {
    id: "islamiat",
    name: "Islamiat",
    group: "Compulsory",
    marks: 100,
    topics: [
      "Fundamental beliefs: Tauheed, Risalat, Akhirah",
      "Introduction to the Holy Quran: revelation, compilation, themes",
      "Selected Surahs and their central teachings",
      "Seerah of the Holy Prophet (PBUH): Makkan period",
      "Seerah of the Holy Prophet (PBUH): Madinan period",
      "The Prophet (PBUH) as statesman, educator and reformer",
      "Pillars of Islam: Salat, Saum, Zakat, Hajj — spirit and impact",
      "Hadith and Sunnah: compilation and major collections",
      "Sources of Islamic law: Quran, Sunnah, Ijma, Qiyas, Ijtihad",
      "Khilafat-e-Rashida: administration and achievements",
      "Islamic social system: family, women's rights, society",
      "Islamic economic system: zakat, riba, distribution of wealth",
      "Islamic political system: shura, justice, rights of citizens",
      "Huquq-ul-Allah and Huquq-ul-Ibad",
      "Islam and science; Islam and the modern world",
      "Islamic civilization's contribution to knowledge"
    ]
  },
  {
    id: "sociology",
    name: "Sociology (Optional)",
    group: "Optional",
    marks: 100,
    topics: [
      "Sociology: definition, scope and relationship with other sciences",
      "Sociological perspectives: functionalism, conflict, interactionism",
      "Early thinkers: Ibn Khaldun, Comte, Spencer",
      "Classical theorists: Durkheim, Weber, Marx",
      "Culture: elements, types, cultural lag, ethnocentrism",
      "Socialization: agencies, theories of self (Mead, Cooley)",
      "Social groups and social institutions",
      "Family, marriage and kinship systems in Pakistan",
      "Religion, education and economy as institutions",
      "Social stratification: class, caste, mobility",
      "Social change: theories, factors, resistance",
      "Deviance, crime and social control",
      "Rural and urban communities; urbanization in Pakistan",
      "Population and demography: theories, census, migration",
      "Social problems of Pakistan: poverty, illiteracy, gender inequality",
      "Research methods: surveys, sampling, questionnaire, observation"
    ]
  },
  {
    id: "physics-1",
    name: "Physics Paper-I (Optional)",
    group: "Optional",
    marks: 100,
    topics: [
      "Vectors: scalar and vector products, vector calculus basics",
      "Kinematics and projectile motion",
      "Newton's laws, friction and applications",
      "Work, energy, power and conservation laws",
      "Linear momentum, collisions and center of mass",
      "Rotational motion: torque, angular momentum, moment of inertia",
      "Gravitation: Kepler's laws, satellites, escape velocity",
      "Simple harmonic motion and damped oscillations",
      "Waves: superposition, standing waves, Doppler effect",
      "Sound: intensity, beats, acoustics",
      "Fluid mechanics: Bernoulli's theorem, viscosity, surface tension",
      "Thermodynamics: laws, heat engines, entropy",
      "Kinetic theory of gases and Maxwell distribution",
      "Elasticity and properties of matter",
      "Numerical problem practice: mechanics and thermodynamics"
    ]
  },
  {
    id: "physics-2",
    name: "Physics Paper-II (Optional)",
    group: "Optional",
    marks: 100,
    topics: [
      "Electrostatics: Coulomb's law, Gauss's law, potential",
      "Capacitors and dielectrics",
      "Current electricity: Ohm's law, Kirchhoff's rules, circuits",
      "Magnetic fields: Biot–Savart and Ampère's laws",
      "Electromagnetic induction: Faraday's and Lenz's laws",
      "Alternating current: RLC circuits, resonance, transformers",
      "Maxwell's equations and electromagnetic waves (qualitative)",
      "Geometrical optics: mirrors, lenses, optical instruments",
      "Physical optics: interference, diffraction, polarization",
      "Special relativity: postulates, time dilation, mass–energy",
      "Quantum physics: photoelectric effect, Compton effect, de Broglie",
      "Atomic physics: Bohr model, spectra, X-rays, lasers",
      "Nuclear physics: radioactivity, fission, fusion, reactors",
      "Semiconductor electronics: diodes, transistors, logic gates",
      "Numerical problem practice: electricity and modern physics"
    ]
  },
  {
    id: "computer-science",
    name: "Computer Science (Optional)",
    group: "Optional",
    marks: 100,
    topics: [
      "Computer fundamentals: generations, types, hardware",
      "Number systems, binary arithmetic and Boolean algebra",
      "Computer organization: CPU, memory hierarchy, I/O",
      "Programming fundamentals: C/C++ syntax, control structures",
      "Functions, arrays, pointers and structures",
      "Object-oriented programming: classes, inheritance, polymorphism",
      "Data structures: stacks, queues, linked lists, trees, graphs",
      "Algorithms: searching, sorting, complexity (Big-O)",
      "Databases: relational model, normalization, ER diagrams",
      "SQL: queries, joins, DDL and DML",
      "Operating systems: processes, scheduling, memory management",
      "Computer networks: OSI/TCP-IP models, IP addressing, LAN/WAN",
      "Internet and web technologies: HTML, HTTP, DNS, email",
      "Software engineering: SDLC, models, testing",
      "Information security: threats, cryptography basics, malware",
      "Artificial intelligence and emerging technologies overview"
    ]
  },
  {
    id: "psychology-1",
    name: "Psychology Paper-I (Optional)",
    group: "Optional",
    marks: 100,
    topics: [
      "Psychology: definition, scope, schools (behaviorism, psychoanalysis, humanism)",
      "Methods of psychology: observation, experiment, case study",
      "Biological bases of behavior: neuron, brain, nervous system",
      "Endocrine glands and behavior",
      "Sensation: vision, hearing and other senses",
      "Perception: Gestalt principles, depth, illusions",
      "Learning: classical and operant conditioning",
      "Learning: observational learning and cognitive approaches",
      "Memory: models, encoding, storage, retrieval, forgetting",
      "Thinking, problem solving and language",
      "Intelligence: theories and measurement (IQ tests)",
      "Motivation: theories, biological and social motives",
      "Emotion: theories and physiological correlates",
      "Personality: trait, psychodynamic and humanistic theories",
      "Developmental psychology: stages from infancy to old age"
    ]
  },
  {
    id: "psychology-2",
    name: "Psychology Paper-II: Experimental (Optional)",
    group: "Optional",
    marks: 100,
    topics: [
      "Experimental psychology: history and scope",
      "The experiment: variables, hypothesis, experimental control",
      "Research designs: between-groups, within-subjects, factorial",
      "Psychophysics: thresholds, Weber's and Fechner's laws",
      "Signal detection theory",
      "Reaction time: types and classic experiments",
      "Experiments on classical and operant conditioning",
      "Experiments on verbal learning and memory (Ebbinghaus onwards)",
      "Experiments on perception and attention",
      "Vigilance and human performance",
      "Statistics: central tendency, variability, correlation",
      "Statistics: t-test, significance, normal distribution basics",
      "Psychological testing: reliability, validity, standardization",
      "Test construction and item analysis",
      "Conducting and reporting experiments; research ethics"
    ]
  }
];

/* Viva voce is tracked as a preparation area, not a written paper. */
const VIVA = {
  id: "viva",
  name: "Viva Voce",
  marks: 300,
  topics: [
    "Self-introduction and academic background talking points",
    "Why civil service / motivation questions",
    "Current affairs discussion practice (spoken)",
    "Province and district knowledge (KP focus)",
    "Optional-subject depth questions practice",
    "Mock interviews with timer and feedback"
  ]
};
