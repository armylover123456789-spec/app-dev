/* MCQ bank keyed by paper id. Each question: q, options (4), a (correct index), exp (explanation).
   This is a starter bank — add more via Settings > Import or by editing this file. */

const QUESTIONS = {
  "english-precis": [
    { q: "Choose the correct sentence.", options: ["He is senior than me.", "He is senior to me.", "He is more senior than I.", "He is senior from me."], a: 1, exp: "Adjectives like senior, junior, superior, inferior take 'to', not 'than'." },
    { q: "The idiom 'to bury the hatchet' means:", options: ["To hide a weapon", "To make peace", "To dig a grave", "To work hard"], a: 1, exp: "'Bury the hatchet' means to end a quarrel and make peace." },
    { q: "Synonym of 'candid':", options: ["Secretive", "Frank", "Rude", "Confused"], a: 1, exp: "Candid means truthful and straightforward — frank." },
    { q: "Antonym of 'obsolete':", options: ["Ancient", "Outdated", "Modern", "Rare"], a: 2, exp: "Obsolete means no longer in use; its opposite is modern/current." },
    { q: "Fill in: He has been living here ___ 2010.", options: ["for", "since", "from", "by"], a: 1, exp: "'Since' is used with a point in time; 'for' with a duration." },
    { q: "Change to indirect: He said, \"I am tired.\"", options: ["He said that he is tired.", "He said that he was tired.", "He says he was tired.", "He said that I was tired."], a: 1, exp: "Present tense in direct speech becomes past in indirect: am → was." },
    { q: "Passive of: 'They will complete the work.'", options: ["The work will completed.", "The work will be completed.", "The work would be completed.", "The work will have completed."], a: 1, exp: "Future simple passive = will + be + past participle." },
    { q: "'To read between the lines' means:", options: ["To read quickly", "To understand the hidden meaning", "To skip lines", "To read aloud"], a: 1, exp: "It means to perceive an implied, unstated meaning." },
    { q: "A good précis should be approximately what fraction of the original passage?", options: ["Half", "One-third", "One-fourth", "Two-thirds"], a: 1, exp: "The standard rule is one-third of the original length, in your own words." },
    { q: "Choose the correctly punctuated sentence.", options: ["Its a fine day.", "It's a fine day.", "Its' a fine day.", "It is a fine day?"], a: 1, exp: "'It's' is the contraction of 'it is'; 'its' is possessive." },
    { q: "'Alma mater' refers to:", options: ["A motherly person", "One's school or university", "A foster home", "A native country"], a: 1, exp: "Alma mater is the institution where one studied." },
    { q: "Pair of words: 'Ingenious' means clever; 'ingenuous' means:", options: ["Dishonest", "Innocent and frank", "Skilled", "Proud"], a: 1, exp: "Ingenuous = innocent, artless, frank. A classic confusable pair." },
    { q: "Fill in: Neither of the boys ___ present.", options: ["were", "was", "are", "have been"], a: 1, exp: "'Neither of' takes a singular verb: was." },
    { q: "One-word substitute: a person who speaks many languages.", options: ["Linguist", "Polyglot", "Orator", "Bilingual"], a: 1, exp: "A polyglot knows/speaks several languages." }
  ],

  "current-affairs": [
    { q: "The Indus Waters Treaty (1960) between Pakistan and India was brokered by:", options: ["United Nations", "World Bank", "USA", "Soviet Union"], a: 1, exp: "The World Bank brokered the treaty; it allocates the three western rivers to Pakistan." },
    { q: "CPEC connects Gwadar port with which Chinese region?", options: ["Shanghai", "Xinjiang (Kashgar)", "Beijing", "Tibet"], a: 1, exp: "CPEC links Gwadar to Kashgar in China's Xinjiang region." },
    { q: "How many permanent members does the UN Security Council have?", options: ["10", "5", "15", "7"], a: 1, exp: "Five permanent members with veto power: USA, UK, France, Russia, China." },
    { q: "Pakistan became a full member of the Shanghai Cooperation Organisation (SCO) in:", options: ["2001", "2017", "2015", "2020"], a: 1, exp: "Pakistan and India both became full SCO members in 2017." },
    { q: "The headquarters of the OIC is located in:", options: ["Riyadh", "Jeddah", "Cairo", "Istanbul"], a: 1, exp: "The Organisation of Islamic Cooperation is headquartered in Jeddah, Saudi Arabia." },
    { q: "The FATF is primarily concerned with:", options: ["Free trade", "Money laundering and terror financing", "Climate finance", "Food security"], a: 1, exp: "The Financial Action Task Force sets standards against money laundering and terrorist financing." },
    { q: "Which amendment merged FATA into Khyber Pakhtunkhwa?", options: ["18th", "25th", "21st", "26th"], a: 1, exp: "The 25th Constitutional Amendment (2018) merged the tribal areas into KP." },
    { q: "The 'two-state solution' relates to which conflict?", options: ["Kashmir", "Israel–Palestine", "Korea", "Cyprus"], a: 1, exp: "It proposes independent Israeli and Palestinian states." },
    { q: "COP summits are held under which UN framework?", options: ["UNDP", "UNFCCC", "UNESCO", "UNHCR"], a: 1, exp: "Conferences of the Parties are held under the UN Framework Convention on Climate Change." },
    { q: "Pakistan's largest export sector is:", options: ["Sports goods", "Textiles", "Rice", "IT services"], a: 1, exp: "Textiles and apparel form the largest share of Pakistan's exports." },
    { q: "The Durand Line is the border between Pakistan and:", options: ["India", "Afghanistan", "Iran", "China"], a: 1, exp: "Drawn in 1893, the Durand Line separates Pakistan and Afghanistan." },
    { q: "SAARC's secretariat is located in:", options: ["New Delhi", "Kathmandu", "Islamabad", "Dhaka"], a: 1, exp: "The SAARC secretariat is in Kathmandu, Nepal." },
    { q: "The NPT stands for:", options: ["Nuclear Power Treaty", "Non-Proliferation Treaty", "National Peace Treaty", "Nuclear Prevention Treaty"], a: 1, exp: "The Treaty on the Non-Proliferation of Nuclear Weapons (1968); Pakistan is not a signatory." },
    { q: "Which organ of the UN settles legal disputes between states?", options: ["Security Council", "International Court of Justice", "General Assembly", "ECOSOC"], a: 1, exp: "The ICJ at The Hague adjudicates disputes between states." }
  ],

  "everyday-science": [
    { q: "The powerhouse of the cell is the:", options: ["Nucleus", "Mitochondrion", "Ribosome", "Golgi body"], a: 1, exp: "Mitochondria produce ATP through cellular respiration." },
    { q: "Deficiency of vitamin C causes:", options: ["Rickets", "Scurvy", "Night blindness", "Anemia"], a: 1, exp: "Scurvy results from vitamin C deficiency; rickets from vitamin D; night blindness from vitamin A." },
    { q: "The normal human body temperature is about:", options: ["35°C", "37°C", "39°C", "40°C"], a: 1, exp: "Normal body temperature is approximately 37°C (98.6°F)." },
    { q: "Sound cannot travel through:", options: ["Water", "Vacuum", "Steel", "Air"], a: 1, exp: "Sound needs a medium; it cannot propagate in a vacuum." },
    { q: "The gas used by plants in photosynthesis is:", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], a: 1, exp: "Plants absorb CO₂ and release O₂ during photosynthesis." },
    { q: "The chemical formula of common salt is:", options: ["KCl", "NaCl", "CaCl₂", "NaOH"], a: 1, exp: "Table salt is sodium chloride, NaCl." },
    { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], a: 1, exp: "Mars appears red due to iron oxide on its surface." },
    { q: "The instrument used to measure blood pressure is:", options: ["Thermometer", "Sphygmomanometer", "Barometer", "Stethoscope"], a: 1, exp: "A sphygmomanometer measures blood pressure (normal ≈ 120/80 mmHg)." },
    { q: "Light travels fastest in:", options: ["Glass", "Vacuum", "Water", "Diamond"], a: 1, exp: "Light's maximum speed (≈3×10⁸ m/s) is in vacuum; media slow it down." },
    { q: "The universal blood donor group is:", options: ["AB+", "O negative", "A+", "B−"], a: 1, exp: "O− blood lacks A, B and Rh antigens, so it can be given to any group." },
    { q: "Ozone layer protects the Earth from:", options: ["Infrared rays", "Ultraviolet rays", "X-rays", "Radio waves"], a: 1, exp: "Stratospheric ozone absorbs most harmful UV radiation." },
    { q: "The smallest unit of heredity is the:", options: ["Cell", "Gene", "Chromosome", "Nucleus"], a: 1, exp: "Genes, segments of DNA, are the basic units of heredity." },
    { q: "An eclipse of the sun occurs when:", options: ["Earth is between sun and moon", "Moon is between sun and earth", "Sun is between earth and moon", "Stars block the sun"], a: 1, exp: "A solar eclipse happens when the moon passes between the sun and the earth." },
    { q: "Insulin regulates the metabolism of:", options: ["Proteins", "Sugar (glucose)", "Fats only", "Water"], a: 1, exp: "Insulin, from the pancreas, controls blood glucose; its deficiency causes diabetes." },
    { q: "Which device converts chemical energy into electrical energy?", options: ["Motor", "Battery", "Generator", "Transformer"], a: 1, exp: "A battery converts stored chemical energy into electricity." }
  ],

  "pak-studies": [
    { q: "The Pakistan Resolution was passed on:", options: ["14 August 1947", "23 March 1940", "28 May 1998", "3 June 1947"], a: 1, exp: "The Lahore Resolution was adopted on 23 March 1940 at Minto Park, Lahore." },
    { q: "Who presented the Two-Nation Theory in his Allahabad Address of 1930?", options: ["Quaid-e-Azam", "Allama Iqbal", "Sir Syed Ahmad Khan", "Liaquat Ali Khan"], a: 1, exp: "Allama Iqbal envisioned a separate Muslim state in northwest India in his 1930 address." },
    { q: "Sir Syed Ahmad Khan founded the MAO College at Aligarh in:", options: ["1857", "1875", "1885", "1906"], a: 1, exp: "The Muhammadan Anglo-Oriental College was founded in 1875; it became Aligarh Muslim University." },
    { q: "The All-India Muslim League was founded in 1906 at:", options: ["Lahore", "Dhaka", "Delhi", "Karachi"], a: 1, exp: "The Muslim League was founded at Dhaka in December 1906." },
    { q: "Pakistan's first constitution was promulgated in:", options: ["1947", "1956", "1962", "1973"], a: 1, exp: "The first constitution came into force on 23 March 1956." },
    { q: "The 1973 Constitution declares Pakistan's official religion to be:", options: ["Secular state", "Islam", "No religion", "All religions equally"], a: 1, exp: "Article 2 of the 1973 Constitution declares Islam the state religion." },
    { q: "East Pakistan separated to become Bangladesh in:", options: ["1965", "1971", "1969", "1973"], a: 1, exp: "After the 1971 war, East Pakistan became Bangladesh on 16 December 1971." },
    { q: "The longest river of Pakistan is:", options: ["Chenab", "Indus", "Jhelum", "Ravi"], a: 1, exp: "The Indus (~2900 km) is Pakistan's longest and most important river." },
    { q: "Tarbela Dam is built on which river?", options: ["Jhelum", "Indus", "Kabul", "Chenab"], a: 1, exp: "Tarbela, one of the world's largest earth-filled dams, is on the Indus. Mangla is on the Jhelum." },
    { q: "The 18th Amendment (2010) is best known for:", options: ["Creating new provinces", "Provincial autonomy", "Presidential system", "Judicial reforms only"], a: 1, exp: "It devolved powers to provinces and abolished the concurrent list." },
    { q: "K-2, the second highest peak in the world, is located in which range?", options: ["Himalayas", "Karakoram", "Hindu Kush", "Sulaiman"], a: 1, exp: "K-2 (8611 m) is in the Karakoram range." },
    { q: "The capital of Khyber Pakhtunkhwa is:", options: ["Mardan", "Peshawar", "Abbottabad", "Swat"], a: 1, exp: "Peshawar is the provincial capital of KP." },
    { q: "Quaid-e-Azam passed away on:", options: ["11 September 1948", "14 August 1948", "25 December 1948", "16 October 1951"], a: 0, exp: "Muhammad Ali Jinnah died on 11 September 1948 in Karachi." },
    { q: "Pakistan conducted its nuclear tests at Chagai in:", options: ["1974", "1998", "1988", "2001"], a: 1, exp: "Pakistan's tests were on 28 May 1998, in Chagai, Balochistan." },
    { q: "Which pass connects Peshawar with Kabul?", options: ["Bolan Pass", "Khyber Pass", "Gomal Pass", "Khunjerab Pass"], a: 1, exp: "The historic Khyber Pass links Peshawar with Kabul through the Hindu Kush." }
  ],

  "islamiat": [
    { q: "The first revelation to the Holy Prophet (PBUH) came in:", options: ["Cave of Thaur", "Cave of Hira", "Masjid-e-Nabvi", "Mina"], a: 1, exp: "The first verses of Surah Al-Alaq were revealed in the Cave of Hira." },
    { q: "How many pillars does Islam have?", options: ["4", "5", "6", "7"], a: 1, exp: "Five: Shahadah, Salat, Zakat, Saum, Hajj." },
    { q: "The Hijrah (migration to Madinah) took place in:", options: ["610 CE", "622 CE", "630 CE", "632 CE"], a: 1, exp: "The Hijrah in 622 CE marks the start of the Islamic calendar." },
    { q: "The longest Surah of the Holy Quran is:", options: ["Surah Al-Imran", "Surah Al-Baqarah", "Surah An-Nisa", "Surah Yaseen"], a: 1, exp: "Surah Al-Baqarah has 286 verses, the longest in the Quran." },
    { q: "The first Caliph of Islam was:", options: ["Hazrat Umar (RA)", "Hazrat Abu Bakr (RA)", "Hazrat Usman (RA)", "Hazrat Ali (RA)"], a: 1, exp: "Hazrat Abu Bakr Siddiq (RA) was elected first Caliph after the Prophet's (PBUH) demise." },
    { q: "Zakat on gold/silver savings is payable at the rate of:", options: ["10%", "2.5%", "5%", "7.5%"], a: 1, exp: "Zakat is 2.5% of qualifying wealth held for one lunar year." },
    { q: "The Quran was compiled into one standard copy during the caliphate of:", options: ["Hazrat Abu Bakr (RA)", "Hazrat Usman (RA)", "Hazrat Ali (RA)", "Hazrat Umar (RA)"], a: 1, exp: "Hazrat Usman (RA) standardized the Mushaf; the first collection began under Hazrat Abu Bakr (RA)." },
    { q: "The Treaty of Hudaybiyyah was signed in:", options: ["2 AH", "6 AH", "8 AH", "10 AH"], a: 1, exp: "Signed in 6 AH (628 CE), the Quran calls it a 'manifest victory'." },
    { q: "'Huquq-ul-Ibad' refers to:", options: ["Rights of Allah", "Rights of fellow human beings", "Rights of rulers", "Rights of scholars"], a: 1, exp: "Huquq-ul-Ibad are the duties owed to other people — a major Islamiat theme." },
    { q: "The most authentic book of Hadith is considered to be:", options: ["Sunan Abu Dawood", "Sahih Bukhari", "Jami Tirmidhi", "Sunan Nasai"], a: 1, exp: "Sahih al-Bukhari is regarded as the most authentic Hadith collection." },
    { q: "The Farewell Sermon (Khutbah Hajjatul Wida) was delivered in:", options: ["8 AH", "10 AH", "11 AH", "9 AH"], a: 1, exp: "Delivered at Arafat during the Prophet's (PBUH) only Hajj in 10 AH." },
    { q: "Which source of Islamic law means 'consensus of scholars'?", options: ["Qiyas", "Ijma", "Ijtihad", "Urf"], a: 1, exp: "Ijma is the consensus of qualified scholars; Qiyas is analogical reasoning." },
    { q: "The Battle of Badr was fought in:", options: ["1 AH", "2 AH", "3 AH", "5 AH"], a: 1, exp: "Badr, the first major battle, occurred in Ramadan 2 AH (624 CE)." },
    { q: "Riba in Islamic economics means:", options: ["Trade profit", "Interest/usury", "Charity", "Tax"], a: 1, exp: "Riba (interest) is prohibited; trade and profit are permitted." }
  ],

  "sociology": [
    { q: "Who is regarded as the father of modern sociology?", options: ["Karl Marx", "Auguste Comte", "Max Weber", "Herbert Spencer"], a: 1, exp: "Auguste Comte coined the term 'sociology' in 1838." },
    { q: "Ibn Khaldun's concept of social solidarity is called:", options: ["Anomie", "Asabiyyah", "Alienation", "Verstehen"], a: 1, exp: "Asabiyyah (group cohesion) is central to Ibn Khaldun's Muqaddimah." },
    { q: "Durkheim's study 'Suicide' linked suicide rates to:", options: ["Poverty alone", "Social integration", "Genetics", "Climate"], a: 1, exp: "Durkheim showed suicide varies with levels of social integration and regulation (e.g. anomic suicide)." },
    { q: "The concept of 'Verstehen' (interpretive understanding) is associated with:", options: ["Durkheim", "Max Weber", "Comte", "Merton"], a: 1, exp: "Weber emphasized understanding the subjective meaning of social action." },
    { q: "The process by which a person learns the culture of society is:", options: ["Stratification", "Socialization", "Diffusion", "Assimilation"], a: 1, exp: "Socialization transmits norms and values; family is its primary agency." },
    { q: "Judging other cultures by the standards of one's own is:", options: ["Cultural relativism", "Ethnocentrism", "Xenocentrism", "Acculturation"], a: 1, exp: "Ethnocentrism regards one's own culture as superior." },
    { q: "'Looking-glass self' theory was given by:", options: ["G.H. Mead", "C.H. Cooley", "Freud", "Piaget"], a: 1, exp: "Cooley: our self-image forms from how we think others see us." },
    { q: "Movement of individuals between social classes is called:", options: ["Migration", "Social mobility", "Diffusion", "Social change"], a: 1, exp: "Social mobility can be vertical (up/down) or horizontal." },
    { q: "A family consisting of parents and their children only is:", options: ["Extended family", "Nuclear family", "Joint family", "Clan"], a: 1, exp: "The nuclear family is parents plus children; extended families include more kin." },
    { q: "Behavior that violates social norms is termed:", options: ["Conformity", "Deviance", "Sanction", "Folkway"], a: 1, exp: "Deviance is norm-violating behavior; crime is deviance that violates law." },
    { q: "Malthus argued that population grows:", options: ["Arithmetically", "Geometrically", "Randomly", "Slowly"], a: 1, exp: "Malthus: population grows geometrically while food supply grows arithmetically." },
    { q: "Norms with moral significance whose violation brings strong reaction are:", options: ["Folkways", "Mores", "Fads", "Fashions"], a: 1, exp: "Mores are strongly held norms (e.g. against theft); folkways are everyday customs." },
    { q: "The unplanned, rapid growth of cities is called:", options: ["Suburbanization", "Urbanization", "Gentrification", "Ruralization"], a: 1, exp: "Urbanization — a key issue in Pakistan where cities grow faster than services." },
    { q: "Which sampling gives every member an equal chance of selection?", options: ["Convenience", "Simple random", "Quota", "Snowball"], a: 1, exp: "Simple random sampling gives each unit an equal, known probability of selection." }
  ],

  "physics-1": [
    { q: "The dot product of two perpendicular vectors is:", options: ["Maximum", "Zero", "Negative", "Unity"], a: 1, exp: "A·B = AB cosθ; cos 90° = 0." },
    { q: "The SI unit of power is:", options: ["Joule", "Watt", "Newton", "Pascal"], a: 1, exp: "Power = work/time; 1 watt = 1 joule per second." },
    { q: "A projectile attains maximum range at a launch angle of:", options: ["30°", "45°", "60°", "90°"], a: 1, exp: "Range R = v²sin2θ/g is maximum when 2θ = 90°, i.e. θ = 45°." },
    { q: "Newton's third law states that action and reaction:", options: ["Act on the same body", "Are equal and opposite on different bodies", "Cancel each other always", "Are unequal"], a: 1, exp: "They are equal in magnitude, opposite in direction, and act on different bodies." },
    { q: "In an elastic collision, which quantities are conserved?", options: ["Momentum only", "Momentum and kinetic energy", "Kinetic energy only", "Neither"], a: 1, exp: "Elastic collisions conserve both momentum and kinetic energy." },
    { q: "The escape velocity from Earth's surface is approximately:", options: ["7.9 km/s", "11.2 km/s", "9.8 km/s", "15 km/s"], a: 1, exp: "v_esc = √(2GM/R) ≈ 11.2 km/s for Earth." },
    { q: "The time period of a simple pendulum depends on:", options: ["Mass of bob", "Length and gravity", "Amplitude only", "Material of bob"], a: 1, exp: "T = 2π√(L/g); independent of mass and (small) amplitude." },
    { q: "Bernoulli's theorem is based on conservation of:", options: ["Mass", "Energy", "Momentum", "Charge"], a: 1, exp: "It applies energy conservation to fluid flow: P + ½ρv² + ρgh = constant." },
    { q: "The Doppler effect concerns the change in:", options: ["Wave speed", "Observed frequency", "Amplitude", "Wavelength only in solids"], a: 1, exp: "Relative motion between source and observer changes the observed frequency." },
    { q: "Entropy of an isolated system in a natural process:", options: ["Decreases", "Increases", "Stays constant", "Becomes zero"], a: 1, exp: "The second law: entropy of an isolated system never decreases." },
    { q: "The moment of inertia depends on:", options: ["Angular velocity", "Mass distribution about the axis", "Torque applied", "Time"], a: 1, exp: "I = Σmr²: it depends on mass and how far it lies from the rotation axis." },
    { q: "At what temperature do Celsius and Fahrenheit scales read the same?", options: ["0°", "−40°", "40°", "−32°"], a: 1, exp: "Setting C = F in F = 9C/5 + 32 gives −40." },
    { q: "The average kinetic energy of gas molecules is proportional to:", options: ["Pressure", "Absolute temperature", "Volume", "Density"], a: 1, exp: "KE_avg = (3/2)kT — directly proportional to absolute temperature." },
    { q: "Work done by a centripetal force on a body in uniform circular motion is:", options: ["Positive", "Zero", "Negative", "Infinite"], a: 1, exp: "Force is perpendicular to displacement, so W = 0." }
  ],

  "physics-2": [
    { q: "Coulomb's law force between two charges varies as:", options: ["1/r", "1/r²", "r²", "1/r³"], a: 1, exp: "F = kq₁q₂/r² — inverse square law." },
    { q: "The SI unit of capacitance is:", options: ["Henry", "Farad", "Coulomb", "Tesla"], a: 1, exp: "1 farad = 1 coulomb per volt." },
    { q: "Kirchhoff's current law is based on conservation of:", options: ["Energy", "Charge", "Momentum", "Mass"], a: 1, exp: "KCL: total current into a junction equals total current out (charge conservation)." },
    { q: "A transformer works on the principle of:", options: ["Self induction", "Mutual induction", "Electrostatics", "Photoelectric effect"], a: 1, exp: "Changing flux in the primary induces EMF in the secondary — mutual induction." },
    { q: "Lenz's law is a consequence of conservation of:", options: ["Charge", "Energy", "Momentum", "Flux"], a: 1, exp: "The induced current opposes the change in flux, preserving energy conservation." },
    { q: "In an RLC series circuit at resonance, the impedance is:", options: ["Maximum", "Minimum (equal to R)", "Zero always", "Infinite"], a: 1, exp: "At resonance X_L = X_C, so Z = R (minimum) and current is maximum." },
    { q: "The photoelectric effect supports the idea that light is:", options: ["A wave only", "Made of quanta (photons)", "Continuous energy", "Electromagnetic only"], a: 1, exp: "Einstein explained it with photons of energy E = hf — light's particle nature." },
    { q: "Interference of light demonstrates its:", options: ["Particle nature", "Wave nature", "Rectilinear propagation", "Polarization only"], a: 1, exp: "Young's double-slit interference is definitive evidence of wave behavior." },
    { q: "According to special relativity, a moving clock:", options: ["Runs fast", "Runs slow", "Stops", "Is unaffected"], a: 1, exp: "Time dilation: moving clocks tick slower relative to a stationary observer." },
    { q: "The half-life of a radioactive element is the time for:", options: ["All atoms to decay", "Half the atoms to decay", "Activity to double", "Mass to vanish"], a: 1, exp: "After one half-life, half the original nuclei remain." },
    { q: "Nuclear fusion powers:", options: ["Nuclear reactors", "The sun and stars", "Radioactive dating", "X-ray machines"], a: 1, exp: "Stars fuse hydrogen into helium; fission powers current reactors." },
    { q: "A semiconductor diode conducts when it is:", options: ["Reverse biased", "Forward biased", "Unbiased", "Heated only"], a: 1, exp: "Forward bias lowers the depletion barrier and lets current flow." },
    { q: "The logic gate whose output is 1 only when all inputs are 1 is:", options: ["OR", "AND", "NOT", "NOR"], a: 1, exp: "AND outputs true only when every input is true." },
    { q: "E = mc² expresses the equivalence of:", options: ["Energy and momentum", "Mass and energy", "Charge and mass", "Heat and work"], a: 1, exp: "Einstein's mass–energy equivalence underlies nuclear energy release." }
  ],

  "computer-science": [
    { q: "The binary equivalent of decimal 10 is:", options: ["1100", "1010", "1001", "1011"], a: 1, exp: "10 = 8 + 2 = 1010 in binary." },
    { q: "Which data structure works on LIFO?", options: ["Queue", "Stack", "Array", "Tree"], a: 1, exp: "A stack is Last-In-First-Out; a queue is FIFO." },
    { q: "The worst-case time complexity of binary search is:", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], a: 1, exp: "Binary search halves the sorted array each step: O(log n)." },
    { q: "In a relational database, a primary key:", options: ["Can repeat", "Uniquely identifies each row", "Is always text", "Links two tables only"], a: 1, exp: "A primary key is unique and non-null for every record; a foreign key links tables." },
    { q: "Which SQL command retrieves data?", options: ["INSERT", "SELECT", "UPDATE", "ALTER"], a: 1, exp: "SELECT queries data; INSERT/UPDATE/DELETE modify it." },
    { q: "Which of these is NOT an operating system?", options: ["Linux", "Oracle", "Windows", "macOS"], a: 1, exp: "Oracle is a database management system." },
    { q: "OSI model has how many layers?", options: ["5", "7", "4", "6"], a: 1, exp: "Seven: physical, data link, network, transport, session, presentation, application." },
    { q: "IPv4 addresses are how many bits long?", options: ["64", "32", "128", "16"], a: 1, exp: "IPv4 uses 32-bit addresses; IPv6 uses 128-bit." },
    { q: "In OOP, deriving a new class from an existing one is called:", options: ["Polymorphism", "Inheritance", "Encapsulation", "Abstraction"], a: 1, exp: "Inheritance lets a subclass reuse and extend a base class." },
    { q: "Which sorting algorithm has average complexity O(n log n)?", options: ["Bubble sort", "Quicksort", "Selection sort", "Insertion sort"], a: 1, exp: "Quicksort (and merge sort/heapsort) average O(n log n); bubble/selection are O(n²)." },
    { q: "DNS translates:", options: ["IP to MAC", "Domain names to IP addresses", "HTTP to HTTPS", "Binary to text"], a: 1, exp: "The Domain Name System resolves names like example.com to IP addresses." },
    { q: "Malware that encrypts files and demands payment is:", options: ["Spyware", "Ransomware", "Adware", "Worm"], a: 1, exp: "Ransomware holds data hostage for payment." },
    { q: "RAM is:", options: ["Permanent storage", "Volatile memory", "A processor", "An output device"], a: 1, exp: "RAM loses its contents when power is off — volatile working memory." },
    { q: "Which SDLC model develops software in repeated cycles with feedback?", options: ["Waterfall", "Iterative/Agile", "Big-bang", "V-model only"], a: 1, exp: "Agile/iterative models build in increments with continuous feedback." },
    { q: "The Boolean expression A + A' equals:", options: ["0", "1", "A", "A'"], a: 1, exp: "Complement law: A OR NOT-A is always true (1)." }
  ],

  "psychology-1": [
    { q: "The founder of psychoanalysis is:", options: ["Watson", "Sigmund Freud", "Skinner", "Rogers"], a: 1, exp: "Freud developed psychoanalysis, emphasizing the unconscious mind." },
    { q: "Classical conditioning was demonstrated by:", options: ["Skinner", "Ivan Pavlov", "Bandura", "Thorndike"], a: 1, exp: "Pavlov's dogs learned to salivate to a bell paired with food." },
    { q: "Operant conditioning emphasizes learning through:", options: ["Association of stimuli", "Consequences (reinforcement/punishment)", "Observation", "Insight"], a: 1, exp: "Skinner: behavior is shaped by its consequences." },
    { q: "The basic unit of the nervous system is the:", options: ["Synapse", "Neuron", "Axon", "Dendrite"], a: 1, exp: "Neurons transmit information; synapses are the junctions between them." },
    { q: "Which part of the brain controls balance and coordination?", options: ["Cerebrum", "Cerebellum", "Medulla", "Thalamus"], a: 1, exp: "The cerebellum coordinates movement and balance." },
    { q: "The Gestalt school emphasized:", options: ["Reflexes", "The whole is more than the sum of parts", "Unconscious drives", "Reinforcement"], a: 1, exp: "Gestalt psychology studies perception of organized wholes (figure-ground, closure)." },
    { q: "STM (short-term memory) typically holds about:", options: ["2 items", "7 ± 2 items", "20 items", "Unlimited items"], a: 1, exp: "Miller's magic number: 7 ± 2 chunks, for roughly 15–30 seconds." },
    { q: "Maslow's hierarchy places which need at the top?", options: ["Safety", "Self-actualization", "Esteem", "Belonging"], a: 1, exp: "Self-actualization — realizing one's full potential — crowns Maslow's pyramid." },
    { q: "IQ was classically computed as:", options: ["MA + CA", "(MA/CA) × 100", "(CA/MA) × 100", "MA − CA"], a: 1, exp: "Intelligence quotient = mental age divided by chronological age, times 100." },
    { q: "The 'Big Five' personality traits include all EXCEPT:", options: ["Openness", "Intelligence", "Neuroticism", "Extraversion"], a: 1, exp: "OCEAN = Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism. Intelligence is separate." },
    { q: "Piaget's stage of abstract logical thinking is:", options: ["Sensorimotor", "Formal operational", "Preoperational", "Concrete operational"], a: 1, exp: "Formal operations (12+ years) bring abstract and hypothetical reasoning." },
    { q: "The James–Lange theory says emotion follows:", options: ["Cognitive appraisal", "Bodily/physiological response", "Brain arousal only", "Facial expression only"], a: 1, exp: "James–Lange: we feel afraid because we tremble — physiology precedes felt emotion." },
    { q: "Observational learning is chiefly associated with:", options: ["Pavlov", "Albert Bandura", "Wundt", "Ebbinghaus"], a: 1, exp: "Bandura's Bobo doll studies showed learning by watching models." },
    { q: "The first psychology laboratory (1879, Leipzig) was set up by:", options: ["William James", "Wilhelm Wundt", "Freud", "Titchener"], a: 1, exp: "Wundt's Leipzig lab marks psychology's birth as an experimental science." }
  ],

  "psychology-2": [
    { q: "The variable manipulated by the experimenter is the:", options: ["Dependent variable", "Independent variable", "Confounding variable", "Control variable"], a: 1, exp: "The IV is manipulated; the DV is measured; confounds are controlled." },
    { q: "Weber's law concerns:", options: ["Reaction time", "Just noticeable differences", "Memory span", "Conditioning"], a: 1, exp: "ΔI/I = k — the JND is a constant proportion of stimulus intensity." },
    { q: "The minimum stimulus energy detectable 50% of the time is the:", options: ["Difference threshold", "Absolute threshold", "Terminal threshold", "Adaptation level"], a: 1, exp: "Absolute threshold — the entry point of sensation in psychophysics." },
    { q: "Ebbinghaus studied memory using:", options: ["Word pairs", "Nonsense syllables", "Pictures", "Stories"], a: 1, exp: "He used nonsense syllables (e.g. ZOF) to study pure memory, producing the forgetting curve." },
    { q: "In a within-subjects design, order effects are controlled by:", options: ["Randomization only", "Counterbalancing", "Larger samples", "Deception"], a: 1, exp: "Counterbalancing varies the order of conditions across participants." },
    { q: "The mean, median and mode are measures of:", options: ["Variability", "Central tendency", "Correlation", "Significance"], a: 1, exp: "They describe the center of a distribution; SD and range describe spread." },
    { q: "A correlation of −0.85 indicates:", options: ["No relationship", "Strong negative relationship", "Weak negative relationship", "Causation"], a: 1, exp: "Close to −1 means strong inverse association; correlation ≠ causation." },
    { q: "Reliability of a test refers to its:", options: ["Accuracy of purpose", "Consistency of scores", "Fairness", "Length"], a: 1, exp: "Reliability = consistency; validity = whether it measures what it claims." },
    { q: "Choice reaction time compared to simple reaction time is:", options: ["Shorter", "Longer", "Equal", "Zero"], a: 1, exp: "Adding response choices increases processing time (Hick's law)." },
    { q: "Signal detection theory separates sensitivity from:", options: ["Attention", "Response bias/criterion", "Memory", "Motivation"], a: 1, exp: "SDT distinguishes d' (sensitivity) from the observer's decision criterion." },
    { q: "A p-value below 0.05 conventionally means results are:", options: ["Invalid", "Statistically significant", "Proven true", "Random"], a: 1, exp: "p < .05: less than 5% probability the result arose by chance under the null hypothesis." },
    { q: "Informed consent in experiments is a requirement of:", options: ["Statistics", "Research ethics", "Sampling", "Design"], a: 1, exp: "Ethics codes require consent, confidentiality, debriefing and the right to withdraw." },
    { q: "The vigilance decrement refers to decline in:", options: ["Memory over years", "Sustained attention performance over time", "IQ with age", "Motivation with reward"], a: 1, exp: "Performance on monitoring tasks drops after ~20–30 minutes of watch." }
  ]
};
