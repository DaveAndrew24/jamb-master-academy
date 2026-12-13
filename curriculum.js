// JAMB MASTER ACADEMY — FULL UTME CURRICULUM
// Coverage: Use of English, Mathematics, Physics and Chemistry.
// Built as a replacement for the old curriculum.js.
// Note: lesson records are syllabus-aligned learning guides. Expand each guide
// with textbook explanations and topic-specific CBT questions as the course develops.

export const subjects = [
  { id: 'english', name: 'English Language', short: 'English', icon: '📘', color: 'blue', tagline: 'Read, write, understand and communicate confidently.', track: 'Foundations → UTME' },
  { id: 'maths', name: 'Mathematics', short: 'Mathematics', icon: '➗', color: 'violet', tagline: 'Build number sense, reasoning and problem-solving skills.', track: 'Foundations → UTME' },
  { id: 'physics', name: 'Physics', short: 'Physics', icon: '⚛️', color: 'orange', tagline: 'Understand matter, energy, motion and the physical world.', track: 'Foundations → UTME' },
  { id: 'chemistry', name: 'Chemistry', short: 'Chemistry', icon: '🧪', color: 'green', tagline: 'Understand substances, atoms, reactions and materials.', track: 'Foundations → UTME' }
];

const syllabus = {
  english: [
    ['Comprehension: passages and main ideas', 'Identify the main theme, stated facts, supporting details, sequence, purpose and conclusions in prose passages.'],
    ['Comprehension: inference and implied meaning', 'Draw conclusions supported by clues; distinguish what is stated from what is implied; recognise assumptions and implications.'],
    ['Comprehension: tone, mood and attitude', 'Identify the writer’s tone, mood, intention, point of view, attitude and methods of emphasis.'],
    ['Comprehension: vocabulary in context', 'Determine contextual meanings, synonyms, antonyms, figurative meanings and meanings of expressions in passages.'],
    ['Summary skills', 'Select relevant points, distinguish major ideas from examples, paraphrase accurately and express points concisely.'],
    ['Cloze passages', 'Use grammar, vocabulary, collocation, context and logical relationships to complete missing words in passages.'],
    ['Lexis: synonyms and antonyms', 'Recognise words with similar and opposite meanings and select the option that fits the sentence context.'],
    ['Lexis: idioms and figurative expressions', 'Interpret idioms, phrasal verbs, figures of speech, literal and figurative meanings.'],
    ['Lexis: register and vocabulary', 'Recognise vocabulary associated with professions, occupations, social settings, academic fields and communication contexts.'],
    ['Structure: parts of speech', 'Identify and use nouns, pronouns, verbs, adjectives, adverbs, prepositions, conjunctions, articles and interjections.'],
    ['Structure: phrases and clauses', 'Recognise phrase and clause types, clause functions, sentence elements and relationships between clauses.'],
    ['Structure: concord and agreement', 'Apply subject–verb agreement, pronoun agreement, tense consistency and other rules of grammatical concord.'],
    ['Structure: tense, aspect and mood', 'Use present, past and future forms, progressive and perfect aspects, conditionals, commands and reported speech.'],
    ['Structure: sentence patterns and transformations', 'Identify sentence types, active and passive voice, direct and indirect speech, question tags and correct word order.'],
    ['Structure: punctuation and mechanics', 'Use capital letters, commas, full stops, colons, semicolons, apostrophes, quotation marks and hyphens correctly.'],
    ['Oral English: vowel sounds', 'Distinguish pure vowels, short and long vowels, diphthongs and common spelling-to-sound differences.'],
    ['Oral English: consonant sounds', 'Identify consonant phonemes, voicing, place and manner of articulation, and commonly confused sounds.'],
    ['Oral English: syllables and stress', 'Count syllables, identify syllable structure, place primary stress and distinguish stress patterns in words.'],
    ['Oral English: rhyme, intonation and emphatic stress', 'Recognise rhyme, rising and falling intonation, sentence stress and how emphasis changes meaning.'],
    ['Recommended reading text: Wounds to Wings', 'Study the JAMB 2027 general reading text, including plot, characters, themes, setting, language and important events.']
  ],
  maths: [
    ['Number systems and numeration', 'Work with whole numbers, integers, rational and irrational numbers, real numbers, number bases and place value.'],
    ['Fractions, decimals and percentages', 'Perform operations, conversions, approximation, rounding, significant figures, percentage increase and decrease.'],
    ['Ratio, proportion and rates', 'Solve direct and inverse proportion, sharing, rates, scale, variation and practical ratio problems.'],
    ['Indices, logarithms and surds', 'Apply laws of indices, standard form, logarithmic laws, change of base and simplification of surds.'],
    ['Sets and Venn diagrams', 'Use set notation, subsets, universal sets, union, intersection, complement and two- or three-set Venn diagrams.'],
    ['Algebraic expressions and operations', 'Expand brackets, factorise expressions, simplify algebraic fractions and evaluate formulae.'],
    ['Linear equations and inequalities', 'Solve linear equations and inequalities in one variable and represent solution sets.'],
    ['Simultaneous equations', 'Solve pairs of linear equations by elimination, substitution and graphical methods; solve simple applications.'],
    ['Quadratic equations', 'Solve quadratic equations by factorisation, completing the square and the quadratic formula; interpret roots.'],
    ['Polynomials and algebraic fractions', 'Add, subtract, multiply and divide polynomials; use factor and remainder ideas; simplify algebraic fractions.'],
    ['Sequences and series', 'Find terms and sums of arithmetic and geometric progressions and solve sequence problems.'],
    ['Variation', 'Solve direct, inverse, joint and partial variation problems using equations and constants of proportionality.'],
    ['Functions and graphs', 'Interpret relations, functions, domain and range; draw and read linear, quadratic and simple other graphs.'],
    ['Coordinate geometry', 'Use Cartesian coordinates, gradient, distance, midpoint, equations of straight lines and parallel or perpendicular lines.'],
    ['Geometry: angles and polygons', 'Apply angle properties, parallel lines, triangles, quadrilaterals, polygons and circle theorems.'],
    ['Mensuration: perimeter and area', 'Calculate perimeter and areas of plane figures, composite shapes and sectors.'],
    ['Mensuration: surface area and volume', 'Calculate surface areas and volumes of prisms, cylinders, cones, pyramids and spheres.'],
    ['Trigonometry', 'Use sine, cosine and tangent, exact values, trigonometric identities, graphs and applications to heights and distances.'],
    ['Bearings and three-dimensional problems', 'Solve bearings, elevation, depression and spatial geometry problems using diagrams and trigonometry.'],
    ['Vectors and transformations', 'Represent and combine vectors; use position vectors and understand translations, reflections, rotations and enlargements.'],
    ['Statistics: data presentation', 'Organise data in tables, charts, histograms, frequency distributions and cumulative frequency graphs.'],
    ['Statistics: averages and dispersion', 'Calculate mean, median, mode, range and basic measures of spread; interpret statistical information.'],
    ['Probability', 'Calculate simple and combined probabilities, use sample spaces, mutually exclusive events and independent events.']
  ],
  physics: [
    ['Physical quantities, units and measurement', 'Identify fundamental and derived quantities, SI units, measuring instruments, precision, accuracy and errors.'],
    ['Dimensions and significant figures', 'Use dimensional formulae, check equations for homogeneity, and report measurements to suitable significant figures.'],
    ['Scalars and vectors', 'Distinguish scalar and vector quantities; add, resolve and represent vectors graphically and analytically.'],
    ['Position, distance and displacement', 'Describe position and motion; distinguish distance from displacement and interpret motion graphs.'],
    ['Speed, velocity and acceleration', 'Calculate average and instantaneous speed, velocity and acceleration from equations, graphs and data.'],
    ['Motion under gravity and projectiles', 'Apply equations of uniformly accelerated motion, free fall and horizontal or angled projectile motion.'],
    ['Newton’s laws of motion', 'Apply inertia, resultant force, F=ma, action and reaction, momentum and impulse.'],
    ['Equilibrium of forces', 'Resolve forces, calculate moments, apply the principle of moments and solve equilibrium problems.'],
    ['Friction', 'Explain limiting friction, coefficient of friction, advantages and disadvantages, and motion on rough surfaces.'],
    ['Circular motion', 'Describe angular motion, centripetal acceleration and centripetal force in circular paths.'],
    ['Gravitation and gravitational fields', 'Distinguish mass and weight; apply gravitational field strength and universal gravitation concepts.'],
    ['Work, energy and power', 'Calculate work, kinetic and potential energy, power and efficiency; apply conservation of energy.'],
    ['Simple machines', 'Use mechanical advantage, velocity ratio and efficiency for levers, pulleys, inclined planes and gears.'],
    ['Elasticity and Hooke’s law', 'Interpret force-extension graphs, elastic limit, spring constant and elastic potential energy.'],
    ['Density and relative density', 'Calculate density and relative density and apply flotation and displacement methods.'],
    ['Pressure in solids and fluids', 'Apply pressure=force/area, liquid pressure, atmospheric pressure and hydraulic principles.'],
    ['Upthrust and flotation', 'Apply Archimedes’ principle, law of flotation and conditions for floating or sinking.'],
    ['Temperature and thermometry', 'Distinguish heat and temperature, compare temperature scales and understand thermometric properties.'],
    ['Thermal expansion', 'Explain linear, area and volume expansion and their practical applications.'],
    ['Heat capacity and specific heat capacity', 'Calculate heat transfer using Q=mcΔT and interpret specific heat capacity experiments.'],
    ['Change of state and latent heat', 'Explain melting, boiling, evaporation, condensation and latent heat calculations.'],
    ['Heat transfer', 'Explain conduction, convection and radiation and their applications in everyday life.'],
    ['Gas laws and kinetic theory', 'Apply Boyle’s law, Charles’ law, pressure law and the ideal gas relationship using kelvin temperature.'],
    ['Waves and wave properties', 'Describe wave motion, amplitude, wavelength, frequency, period, speed and energy transfer.'],
    ['Sound waves', 'Explain production and propagation of sound, pitch, loudness, resonance, echoes and applications.'],
    ['Light: reflection and mirrors', 'Apply laws of reflection, plane and curved mirrors, image formation and mirror formulae.'],
    ['Light: refraction and lenses', 'Apply refraction, refractive index, total internal reflection, lenses, image formation and optical instruments.'],
    ['Dispersion and electromagnetic spectrum', 'Explain dispersion, colour, spectrum regions and uses of electromagnetic radiation.'],
    ['Electrostatics', 'Explain electric charge, charging methods, conductors, insulators, electric fields and potential.'],
    ['Capacitors', 'Explain capacitance, factors affecting capacitance, combinations and energy stored in capacitors.'],
    ['Electric current and circuits', 'Use current, charge, potential difference, resistance, Ohm’s law and circuit symbols.'],
    ['Electrical resistance and networks', 'Calculate series and parallel resistance, internal resistance and electrical measurements.'],
    ['Electrical energy and power', 'Calculate electrical power, energy consumption, heating effect and cost of electrical energy.'],
    ['Magnetism', 'Describe magnetic fields, field patterns, magnets, magnetic materials and the Earth’s magnetic field.'],
    ['Electromagnetism and electromagnetic induction', 'Explain magnetic effects of current, motors, generators, transformers and induced e.m.f.'],
    ['Alternating and direct current', 'Distinguish AC and DC, interpret simple waveforms and explain rectification and domestic supply.'],
    ['Atomic and nuclear physics', 'Explain atomic structure, radioactivity, alpha, beta and gamma emissions, half-life, fission and fusion.'],
    ['Electronics and communication', 'Understand basic semiconductor devices, diodes, transistors and elementary communication principles.'],
    ['Energy resources and environmental physics', 'Compare renewable and non-renewable energy sources, energy conversion and environmental effects.']
  ],
  chemistry: [
    ['Nature of matter and separation techniques', 'Distinguish elements, compounds and mixtures; explain states of matter and physical separation methods.'],
    ['Atomic structure and isotopy', 'Describe protons, neutrons and electrons; use atomic and mass numbers; explain isotopes and electron arrangement.'],
    ['Periodic table and periodicity', 'Use groups and periods; explain trends in atomic size, ionisation energy, electronegativity and metallic character.'],
    ['Chemical bonding and structure', 'Explain ionic, covalent and metallic bonding, intermolecular forces and properties of substances.'],
    ['Chemical formulae, equations and laws', 'Write formulae, balance equations and apply conservation of mass and simple chemical laws.'],
    ['Mole concept and stoichiometry', 'Calculate relative masses, moles, particle numbers, reacting masses, empirical and molecular formulae.'],
    ['Gas laws and gas volume relationships', 'Apply gas laws, molar gas volume and volume relationships in gaseous reactions.'],
    ['Solutions and solubility', 'Explain solutes and solvents, solubility curves, saturated solutions, crystallisation and factors affecting solubility.'],
    ['Concentration and titration calculations', 'Calculate molar concentration, dilution and quantities from acid-base titration data.'],
    ['Acids, bases and salts', 'Classify acids, bases and alkalis; use indicators and pH; explain neutralisation, salt preparation and properties.'],
    ['Oxidation, reduction and electrochemistry', 'Use oxidation numbers and electron transfer; explain redox reactions, electrolysis and electrochemical cells.'],
    ['Rates of chemical reactions', 'Explain collision theory and effects of concentration, temperature, pressure, surface area and catalysts.'],
    ['Chemical equilibrium', 'Explain reversible reactions, dynamic equilibrium and effects of changing conditions.'],
    ['Energy changes in reactions', 'Distinguish exothermic and endothermic reactions and interpret simple energy profile diagrams.'],
    ['Non-metals and their compounds', 'Study hydrogen, oxygen, water, halogens, nitrogen, sulphur and carbon and important compounds.'],
    ['Metals and their compounds', 'Study occurrence, extraction, properties, uses and reactions of common metals and their compounds.'],
    ['Organic chemistry and hydrocarbons', 'Name and classify organic compounds; study alkanes, alkenes, alkynes, isomerism and characteristic reactions.'],
    ['Functional groups and industrial chemistry', 'Study alcohols, carboxylic acids, esters, polymers, petroleum, soaps, detergents, fertilisers and industrial processes.']
  ]
};

const foundations = {
  english: {
    JSS1: ['Alphabet, spelling and syllables', 'Nouns, pronouns and verbs', 'Simple sentences and punctuation', 'Basic vocabulary and reading'],
    JSS2: ['Parts of speech', 'Tenses and concord', 'Paragraphs and comprehension', 'Synonyms and antonyms'],
    JSS3: ['Phrases and clauses', 'Letter and essay writing', 'Summary foundations', 'Speech sounds and figures of speech'],
    SSS1: ['Sentence patterns', 'Essay and comprehension skills', 'Vowels and consonants', 'Grammar and vocabulary'],
    SSS2: ['Advanced concord and clauses', 'Summary and register', 'Oral English and stress', 'Literary and figurative language'],
    SSS3: ['Advanced comprehension', 'Lexis and structure', 'Oral forms', 'UTME reading text and revision']
  },
  maths: {
    JSS1: ['Whole numbers and place value', 'Fractions and decimals', 'Factors and multiples', 'Basic geometry and measurement'],
    JSS2: ['Integers and directed numbers', 'Algebraic expressions', 'Ratio and proportion', 'Angles, perimeter and area'],
    JSS3: ['Percentages and financial arithmetic', 'Linear equations', 'Statistics and probability', 'Pythagoras and basic trigonometry'],
    SSS1: ['Sets and number bases', 'Indices and logarithms', 'Algebra and graphs', 'Coordinate geometry and trigonometry'],
    SSS2: ['Quadratic equations', 'Sequences and series', 'Circle geometry', 'Statistics and vectors'],
    SSS3: ['Functions and advanced algebra', 'Differentiation and integration foundations', 'Probability', 'UTME problem-solving']
  },
  physics: {
    SSS1: ['Measurement and units', 'Motion and forces', 'Scalars and vectors', 'Density, pressure and heat'],
    SSS2: ['Work, energy and power', 'Waves and sound', 'Light and optics', 'Current electricity'],
    SSS3: ['Electrostatics and magnetism', 'Electromagnetic induction', 'Modern and nuclear physics', 'UTME calculations and revision']
  },
  chemistry: {
    SSS1: ['Matter and separation', 'Atoms and periodic table', 'Symbols, formulae and equations', 'Chemical bonding'],
    SSS2: ['Mole concept', 'Acids, bases and salts', 'Rates and equilibrium', 'Solutions and gas laws'],
    SSS3: ['Redox and electrolysis', 'Organic chemistry', 'Metals and non-metals', 'Industrial chemistry and UTME revision']
  }
};

const makeLesson = (subject, title, index) => {
  const [topic, objective] = title;
  const id = `${subject}-utme-${String(index + 1).padStart(2, '0')}`;
  const label = subjects.find(s => s.id === subject).name;
  const explanation = [
    `${topic} is part of the ${label} syllabus. Start by learning the key terms and the meaning of each idea before attempting examination questions.`,
    `Core learning objective: ${objective}`,
    `Study method: read the definition, write the important rules or relationships in your own words, work through at least two examples, then attempt questions without looking at the notes.`,
    `UTME skill: be able to recognise what a question is testing, select the correct principle or rule, show your working where calculations are involved, and check whether the answer is reasonable.`
  ];
  const notes = [
    `Topic: ${topic}.`,
    `What you must master: ${objective}`,
    'Create a one-page revision note containing definitions, rules, formulae where relevant, common mistakes and one worked example.',
    'After studying, answer topic-based CBT questions and review every wrong answer.'
  ];
  const subtopics = [
    'Key terms and basic definitions',
    'Rules, principles and important relationships',
    'Worked examples and common examination applications',
    'Typical UTME question styles and revision'
  ];
  return {
    id, subject, level: 'UTME', title: topic, duration: '35 min',
    overview: objective,
    explanation, notes,
    example: `Study example for ${topic}: identify the information given in a question, connect it to the relevant rule or concept, solve one step at a time, and check the final result against the question.`,
    steps: [
      `Read the topic objective: ${objective}`,
      'Write down unfamiliar terms and find their meanings.',
      'Study the relevant rule, process, diagram or formula.',
      'Work through examples and explain each step aloud.',
      'Attempt at least 10 topic-based CBT questions and review mistakes.'
    ],
    subtopics,
    quiz: {
      question: `Which is the best first step when studying ${topic}?`,
      options: ['Memorise answers without understanding', 'Understand the key terms and learning objective', 'Skip examples and practise only guesses', 'Ignore the topic until the examination'],
      answer: 1,
      why: 'Understanding the key terms and objective gives you the foundation needed to learn the topic and answer unfamiliar questions.'
    },
    isStarter: false,
    youtubeQuery: `${label} JAMB UTME ${topic} lesson explained for beginners`
  };
};

export const lessons = [
  ...Object.entries(syllabus).flatMap(([subject, topics]) => topics.map((topic, index) => makeLesson(subject, topic, index)))
];

export const roadmap = Object.fromEntries(
  Object.entries(syllabus).map(([subject, topics]) => [
    subject,
    {
      ...foundations[subject],
      UTME: topics.map(item => item[0])
    }
  ])
);

export const practiceQuestions = lessons.map(lesson => ({
  subject: lesson.subject,
  topicId: lesson.id,
  topic: lesson.title,
  ...lesson.quiz
}));

export const syllabusMetadata = {
  edition: 'JAMB 2027 UTME preparation',
  subjects: ['Use of English', 'Mathematics', 'Physics', 'Chemistry'],
  readingText: 'Wounds to Wings — Adekoya Samuel Ebunoluwa',
  note: 'Always compare this learning map with the latest subject documents on JAMB IBASS. If JAMB issues a revised syllabus or reading text, update this file.',
  officialSyllabusPortal: 'https://ibass.jamb.gov.ng/'
};
