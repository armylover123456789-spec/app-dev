/* Flashcards keyed by paper id: { f: front, b: back }.
   Reviewed with a spaced-repetition scheduler (see app.js). */

const FLASHCARDS = {
  "english-precis": [
    { f: "Idiom: 'A blessing in disguise'", b: "Something that seems bad at first but turns out to be good." },
    { f: "Idiom: 'To beat about the bush'", b: "To avoid coming to the point; to talk irrelevantly." },
    { f: "Idiom: 'Once in a blue moon'", b: "Very rarely." },
    { f: "Pair: 'Affect' vs 'Effect'", b: "Affect = verb (to influence). Effect = noun (result); as a verb it means to bring about." },
    { f: "Pair: 'Principal' vs 'Principle'", b: "Principal = chief/head (or main). Principle = a rule or moral standard." },
    { f: "Rule: 'Neither...nor' verb agreement", b: "The verb agrees with the nearer subject: 'Neither the boys nor the teacher WAS present.'" },
    { f: "Précis: 3 golden rules", b: "1) One-third length. 2) Own words, third person, past tense where suitable. 3) A short, apt title." },
    { f: "Idiom: 'To burn the midnight oil'", b: "To work or study late into the night." },
    { f: "One-word: fear of enclosed places", b: "Claustrophobia." },
    { f: "One-word: one who abandons his religion", b: "Apostate." }
  ],
  "current-affairs": [
    { f: "Indus Waters Treaty — year, broker, rivers to Pakistan", b: "1960, brokered by the World Bank. Western rivers to Pakistan: Indus, Jhelum, Chenab." },
    { f: "UN Security Council P5", b: "USA, UK, France, Russia, China — each holds veto power." },
    { f: "CPEC", b: "China-Pakistan Economic Corridor: Gwadar–Kashgar; flagship of Belt & Road; energy, infrastructure, SEZs." },
    { f: "FATF", b: "Financial Action Task Force — global watchdog against money laundering and terror financing; Pakistan exited its grey list in Oct 2022." },
    { f: "25th Amendment", b: "2018 — merged FATA (tribal areas) into Khyber Pakhtunkhwa." },
    { f: "SCO members relevant to Pakistan", b: "Pakistan joined as full member in 2017 alongside India; China and Russia lead the bloc." },
    { f: "COP summits", b: "Annual UN climate conferences under UNFCCC; Paris Agreement (2015) targets warming below 1.5–2°C." },
    { f: "Kashmir: Article 370", b: "Indian constitutional provision giving IIOJK special status; revoked by India on 5 August 2019 — rejected by Pakistan." },
    { f: "IMF and Pakistan", b: "Pakistan is a frequent IMF borrower; programs require fiscal discipline, energy-tariff and tax reforms." },
    { f: "Two-state solution", b: "Proposed resolution of Israel–Palestine conflict: independent Palestine (1967 borders, East Jerusalem capital) beside Israel." }
  ],
  "everyday-science": [
    { f: "Vitamins and deficiency diseases", b: "A → night blindness; B1 → beriberi; C → scurvy; D → rickets; B12/iron → anemia." },
    { f: "Speed of light and sound", b: "Light ≈ 3×10⁸ m/s in vacuum; sound ≈ 343 m/s in air (needs a medium)." },
    { f: "Human heart chambers and blood groups", b: "4 chambers (2 atria, 2 ventricles). Universal donor: O−; universal recipient: AB+." },
    { f: "Photosynthesis equation", b: "6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂ (in chloroplasts, using chlorophyll)." },
    { f: "Greenhouse gases", b: "CO₂, methane (CH₄), nitrous oxide, water vapor — trap infrared heat, warming the planet." },
    { f: "pH scale", b: "0–14. Below 7 acidic, 7 neutral (pure water), above 7 basic/alkaline." },
    { f: "DNA", b: "Deoxyribonucleic acid — double helix (Watson & Crick, 1953); carries genetic code in genes on chromosomes (humans: 46)." },
    { f: "Units: force, pressure, energy, power", b: "Newton, Pascal, Joule, Watt." },
    { f: "Solar system quick facts", b: "8 planets; largest: Jupiter; hottest: Venus; Red Planet: Mars; Earth's satellite: Moon (~384,400 km away)." },
    { f: "Antibiotics vs vaccines", b: "Antibiotics kill/inhibit bacteria (not viruses). Vaccines train immunity in advance (Jenner: smallpox; Fleming: penicillin 1928)." }
  ],
  "pak-studies": [
    { f: "Key dates: 1857, 1875, 1906, 1930, 1940, 1947", b: "War of Independence; Aligarh MAO College; Muslim League founded (Dhaka); Allahabad Address; Lahore Resolution (23 March); Independence (14 August)." },
    { f: "Constitutions of Pakistan", b: "1956 (first, Islamic Republic), 1962 (presidential, Ayub), 1973 (current, parliamentary, unanimous)." },
    { f: "18th Amendment (2010)", b: "Provincial autonomy, abolished concurrent list, renamed NWFP to Khyber Pakhtunkhwa, restored parliamentary character." },
    { f: "Major dams", b: "Tarbela (Indus, largest earth-filled), Mangla (Jhelum), Warsak (Kabul river, KP), Diamer-Bhasha (under construction, Indus)." },
    { f: "Quaid-e-Azam milestones", b: "Born 25 Dec 1876 Karachi; joined ML 1913; 14 Points 1929; Governor-General 1947; died 11 Sept 1948." },
    { f: "Highest peaks of Pakistan", b: "K-2 (8611 m, Karakoram, world #2), Nanga Parbat (Himalayas), Tirich Mir (Hindu Kush, highest of that range)." },
    { f: "1971 tragedy — causes", b: "Political disparity, language issue (Bengali), economic grievances, 1970 election deadlock, military action, Indian intervention → Bangladesh, 16 Dec 1971." },
    { f: "KP quick facts", b: "Capital Peshawar; merged districts (ex-FATA) added 2018; Khyber Pass to Kabul; major rivers: Kabul, Swat, Kunhar; Tarbela dam located in KP." },
    { f: "Pakistan's borders", b: "India (east, ~Radcliffe Line/LoC), Afghanistan (Durand Line, ~2640 km), Iran (Goldsmith Line), China (Khunjerab), Arabian Sea (south)." },
    { f: "Objectives Resolution", b: "March 1949, moved by Liaquat Ali Khan — sovereignty of Allah, democratic principles, rights of minorities; now Article 2A." }
  ],
  "islamiat": [
    { f: "Five pillars of Islam", b: "Shahadah (faith), Salat (prayer), Zakat (2.5% almsgiving), Saum (fasting in Ramadan), Hajj (pilgrimage, once if able)." },
    { f: "Makkan vs Madinan period", b: "Makkah 610–622 CE: creed, patience, persecution. Madinah 622–632: state-building, Misaq-e-Madina, battles, law." },
    { f: "Battles timeline", b: "Badr 2 AH, Uhud 3 AH, Khandaq (Trench) 5 AH, Hudaybiyyah treaty 6 AH, Khyber 7 AH, Conquest of Makkah 8 AH." },
    { f: "Khulafa-e-Rashideen in order", b: "Abu Bakr (632–634), Umar (634–644), Usman (644–656), Ali (656–661) — may Allah be pleased with them." },
    { f: "Sources of Islamic law", b: "Primary: Quran, Sunnah. Secondary: Ijma (consensus), Qiyas (analogy); Ijtihad = independent reasoning." },
    { f: "Sahih Sittah (six authentic Hadith books)", b: "Bukhari, Muslim, Abu Dawood, Tirmidhi, Nasai, Ibn Majah." },
    { f: "Compilation of the Quran", b: "Collected under Abu Bakr (RA) after Yamama; standardized single Mushaf under Usman (RA)." },
    { f: "Huquq-ul-Allah vs Huquq-ul-Ibad", b: "Duties to Allah (worship) vs duties to people (justice, honesty, parents' rights, neighbors) — the latter is not forgiven without the victim's pardon." },
    { f: "Farewell Sermon key points", b: "10 AH at Arafat: sanctity of life & property, equality of all races, women's rights, end of riba, Quran & Sunnah as guidance." },
    { f: "Zakat essentials", b: "2.5% of savings above nisab (87.48 g gold / 612.36 g silver) held one lunar year; recipients listed in Surah At-Tawbah 9:60." }
  ],
  "sociology": [
    { f: "Auguste Comte", b: "Father of sociology (coined term 1838); law of three stages: theological → metaphysical → positive (scientific)." },
    { f: "Ibn Khaldun", b: "Muqaddimah (1377); asabiyyah (social solidarity) drives rise and fall of states; pioneer of scientific history/sociology." },
    { f: "Durkheim key ideas", b: "Social facts; mechanical vs organic solidarity; anomie; 'Suicide' study — integration and regulation." },
    { f: "Weber key ideas", b: "Verstehen (interpretive understanding); Protestant Ethic & capitalism; bureaucracy; authority types: traditional, charismatic, legal-rational." },
    { f: "Marx key ideas", b: "Class conflict (bourgeoisie vs proletariat), historical materialism, alienation, base and superstructure." },
    { f: "Norms hierarchy", b: "Folkways (customs) < mores (moral weight) < laws (state-enforced); taboos = strongest prohibitions." },
    { f: "Socialization agencies", b: "Family (primary), school, peer group, media, religion, workplace." },
    { f: "Types of social mobility", b: "Vertical (up/down), horizontal (same level), intergenerational, intragenerational." },
    { f: "Demographic transition model", b: "Stage 1: high birth+death; Stage 2: death falls (population explosion); Stage 3: birth falls; Stage 4: both low." },
    { f: "Cooley & Mead on self", b: "Cooley: looking-glass self. Mead: I/Me, role-taking, significant vs generalized other." }
  ],
  "physics-1": [
    { f: "Equations of motion", b: "v = u + at; s = ut + ½at²; v² = u² + 2as (constant acceleration)." },
    { f: "Work–energy theorem", b: "Net work done on a body = change in its kinetic energy: W = ΔKE." },
    { f: "Kepler's three laws", b: "1) Elliptical orbits, sun at focus. 2) Equal areas in equal times. 3) T² ∝ r³." },
    { f: "SHM formulas", b: "a = −ω²x; T(pendulum) = 2π√(L/g); T(spring) = 2π√(m/k)." },
    { f: "Bernoulli's equation", b: "P + ½ρv² + ρgh = constant along a streamline (ideal fluid) — basis of lift and venturi effect." },
    { f: "First law of thermodynamics", b: "ΔU = Q − W: change in internal energy = heat added minus work done by system." },
    { f: "Carnot efficiency", b: "η = 1 − T_cold/T_hot (temperatures in kelvin) — the maximum possible efficiency." },
    { f: "Angular momentum conservation", b: "L = Iω stays constant without external torque — why a spinning skater speeds up pulling arms in." },
    { f: "Escape velocity", b: "v = √(2GM/R) ≈ 11.2 km/s for Earth; independent of the projectile's mass." },
    { f: "Doppler effect (sound)", b: "f' = f (v ± v_o)/(v ∓ v_s): approach raises pitch, recession lowers it." }
  ],
  "physics-2": [
    { f: "Coulomb's law", b: "F = kq₁q₂/r², k = 9×10⁹ N·m²/C² — attractive for unlike, repulsive for like charges." },
    { f: "Ohm's law and resistivity", b: "V = IR; R = ρL/A — resistance grows with length, shrinks with cross-section." },
    { f: "Faraday's & Lenz's laws", b: "EMF = −dΦ/dt; induced current opposes the change in magnetic flux." },
    { f: "Transformer relation", b: "V_s/V_p = N_s/N_p; ideal power conserved: V_pI_p = V_sI_s." },
    { f: "Photoelectric equation", b: "hf = φ + KE_max — photon energy = work function + max electron kinetic energy (Einstein, Nobel 1921)." },
    { f: "Bohr model basics", b: "Quantized orbits: E_n = −13.6/n² eV for hydrogen; photons emitted on downward transitions." },
    { f: "Radioactive decay", b: "N = N₀e^(−λt); half-life T½ = 0.693/λ; α = helium nucleus, β = electron, γ = photon." },
    { f: "Fission vs fusion", b: "Fission: heavy nucleus splits (U-235, reactors). Fusion: light nuclei combine (sun, H→He); both release binding energy." },
    { f: "Young's double slit", b: "Fringe spacing y = λL/d — interference proves the wave nature of light." },
    { f: "Logic gates truth", b: "AND: all 1→1. OR: any 1→1. NOT: inverts. NAND/NOR: negated AND/OR (universal gates)." }
  ],
  "computer-science": [
    { f: "Number systems", b: "Binary (2), Octal (8), Decimal (10), Hexadecimal (16). 1 byte = 8 bits; 1 KB = 1024 B." },
    { f: "Data structure use-cases", b: "Stack: undo/recursion (LIFO). Queue: scheduling (FIFO). Tree: hierarchies/DB indexes. Graph: networks." },
    { f: "Big-O of common algorithms", b: "Binary search O(log n); merge/quick sort O(n log n); bubble sort O(n²); hash lookup O(1) average." },
    { f: "Normalization", b: "1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency. Reduces redundancy/anomalies." },
    { f: "SQL joins", b: "INNER: matching rows only. LEFT: all left + matches. RIGHT: all right + matches. FULL: everything." },
    { f: "OSI layers mnemonic", b: "Please Do Not Throw Sausage Pizza Away — Physical, Data link, Network, Transport, Session, Presentation, Application." },
    { f: "Process vs thread", b: "Process: independent program with own memory. Thread: lightweight unit inside a process sharing its memory." },
    { f: "OOP four pillars", b: "Encapsulation, Abstraction, Inheritance, Polymorphism." },
    { f: "Symmetric vs asymmetric encryption", b: "Symmetric: one shared key (AES, fast). Asymmetric: public/private pair (RSA, key exchange & signatures)." },
    { f: "TCP vs UDP", b: "TCP: connection-oriented, reliable, ordered (web, email). UDP: connectionless, fast, no guarantees (streaming, DNS)." }
  ],
  "psychology-1": [
    { f: "Schools of psychology", b: "Structuralism (Wundt/Titchener), Functionalism (James), Behaviorism (Watson/Skinner), Psychoanalysis (Freud), Gestalt, Humanism (Maslow/Rogers), Cognitive." },
    { f: "Freud's personality structure", b: "Id (pleasure principle), Ego (reality principle), Superego (morality); plus psychosexual stages and defense mechanisms." },
    { f: "Classical conditioning terms", b: "UCS→UCR naturally; CS paired with UCS → CR. Extinction, spontaneous recovery, generalization, discrimination." },
    { f: "Reinforcement schedules", b: "Fixed/variable × ratio/interval; variable ratio (gambling) yields the strongest, most extinction-resistant responding." },
    { f: "Memory stages", b: "Sensory (<1s) → short-term (7±2, ~20s) → long-term (unlimited). Encoding, storage, retrieval; chunking and rehearsal help." },
    { f: "Piaget's stages", b: "Sensorimotor (0–2), Preoperational (2–7), Concrete operational (7–11), Formal operational (12+)." },
    { f: "Theories of emotion", b: "James–Lange: body → emotion. Cannon–Bard: simultaneous. Schachter–Singer: arousal + cognitive label." },
    { f: "Intelligence theories", b: "Spearman's g, Thurstone's primary abilities, Gardner's multiple intelligences, Sternberg's triarchic; Binet began IQ testing." },
    { f: "Neuron transmission", b: "Dendrites receive → axon fires action potential (all-or-none) → neurotransmitters cross synapse (dopamine, serotonin, ACh)." },
    { f: "Maslow's hierarchy", b: "Physiological → Safety → Love/Belonging → Esteem → Self-actualization." }
  ],
  "psychology-2": [
    { f: "Variables in an experiment", b: "IV: manipulated. DV: measured. Extraneous/confounding: controlled via randomization, matching, counterbalancing." },
    { f: "Weber & Fechner laws", b: "Weber: ΔI/I = k (JND proportional to intensity). Fechner: sensation grows with log of stimulus." },
    { f: "Experimental designs", b: "Between-groups (different subjects per condition), within-subjects (same subjects, counterbalance), factorial (2+ IVs, shows interactions)." },
    { f: "Reliability types", b: "Test-retest, split-half, alternate forms, inter-rater. A test can be reliable but not valid — never valid without reliability." },
    { f: "Validity types", b: "Content, criterion (predictive/concurrent), construct, face validity." },
    { f: "Descriptive statistics", b: "Central tendency: mean/median/mode. Spread: range, variance, SD. Normal curve: ~68% within ±1 SD, 95% within ±2." },
    { f: "Ebbinghaus findings", b: "Forgetting curve: steep loss in first hours then plateaus; savings method; spaced practice beats massed (cramming)." },
    { f: "Signal detection outcomes", b: "Hit, miss, false alarm, correct rejection; d' measures sensitivity apart from response bias." },
    { f: "Reaction time types", b: "Simple RT (one stimulus/response) < choice RT (Hick's law: RT grows with log of alternatives); Donders' subtraction method." },
    { f: "Research ethics checklist", b: "Informed consent, no harm, confidentiality, right to withdraw, debriefing (esp. after deception), institutional approval." }
  ]
};
