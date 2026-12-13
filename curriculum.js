export const subjects = [
  { id: 'english', name: 'English Language', short: 'English', icon: '📘', color: 'blue', tagline: 'Read, write, understand and communicate confidently.', track: 'JSS1 → SSS3 → UTME' },
  { id: 'maths', name: 'Mathematics', short: 'Mathematics', icon: '➗', color: 'violet', tagline: 'Build number sense, reasoning and problem-solving skills.', track: 'JSS1 → SSS3 → UTME' },
  { id: 'physics', name: 'Physics', short: 'Physics', icon: '⚛️', color: 'orange', tagline: 'Understand matter, energy, motion and the physical world.', track: 'Foundations → SSS3 → UTME' },
  { id: 'chemistry', name: 'Chemistry', short: 'Chemistry', icon: '🧪', color: 'green', tagline: 'Understand substances, atoms, reactions and materials.', track: 'Foundations → SSS3 → UTME' }
];

const makeTopic = (id, subject, level, title, duration, overview, explanation, notes, example, steps, subtopics, quiz, isStarter = true) => ({
  id, subject, level, title, duration, overview, explanation, notes, example, steps, subtopics,
  quiz,
  isStarter,
  youtubeQuery: `${subject} ${level} ${title} lesson for beginners`,
});

export const lessons = [
  // ENGLISH LANGUAGE — JSS1 foundations
  makeTopic('eng-nouns', 'english', 'JSS1', 'Nouns: naming words', '20 min',
    'Learn how to identify the names of people, places, animals and things.',
    [
      'A noun is a word used to name a person, place, animal, thing or idea. Look around you: teacher, Kaduna, goat, pencil and honesty are all nouns.',
      'Common nouns name general things: boy, city, school and river. Proper nouns name particular people or places and begin with capital letters: David, Abuja, Nigeria and River Niger.',
      'A noun can be singular (one) or plural (more than one). Many plurals take -s or -es: book becomes books; box becomes boxes. Some change differently: child becomes children; tooth becomes teeth.',
      'Nouns can also name things we cannot touch, such as kindness, fear and happiness. These are abstract nouns.'
    ],
    ['A noun names a person, place, animal, thing or idea.', 'Common noun: a general name. Proper noun: a specific name and starts with a capital letter.', 'Singular means one; plural means more than one.', 'Abstract nouns name ideas or feelings.'],
    'In “Amina bought three oranges at the market”, the nouns are Amina, oranges and market.',
    ['Ask: “Who or what is being named?”', 'Amina = a specific person, so it is a proper noun.', 'oranges = things; market = a place.', 'The word three tells us how many oranges; it is not a noun.'],
    ['Common and proper nouns', 'Singular and plural nouns', 'Concrete and abstract nouns'],
    { question: 'Which of these is a proper noun?', options: ['school', 'Nigeria', 'teacher', 'river'], answer: 1, why: 'Nigeria is the specific name of a country, so it is a proper noun.' }),
  makeTopic('eng-sentences', 'english', 'JSS1', 'Building simple sentences', '25 min',
    'Learn how words work together to express a complete thought.',
    [
      'A sentence is a group of words that makes complete sense. It normally begins with a capital letter and ends with a full stop, question mark or exclamation mark.',
      'A simple sentence usually has a subject and a predicate. The subject tells us who or what the sentence is about. The predicate tells us what the subject does or what is said about it.',
      'Example: “The girl sings.” The girl is the subject; sings is the predicate. We can add details: “The young girl sings beautifully every morning.”',
      'A sentence must have a clear meaning. “Because the boy was late” leaves us waiting for the rest of the idea. “Because the boy was late, he missed the bus” is complete.'
    ],
    ['A sentence expresses a complete thought.', 'Start a sentence with a capital letter.', 'Use a full stop (.), question mark (?) or exclamation mark (!), depending on its purpose.', 'Subject = who or what the sentence is about; predicate = what is said about the subject.'],
    '“My brother plays football.” Subject: My brother. Predicate: plays football.',
    ['Find the person or thing being discussed: “My brother”.', 'Find what the person does: “plays football”.', 'The sentence is complete and ends with a full stop.'],
    ['Subject and predicate', 'Capital letters and punctuation', 'Statements and questions'],
    { question: 'Which sentence is correctly punctuated?', options: ['where are you going.', 'Where are you going?', 'where are you going?', 'Where are you going'], answer: 1, why: 'A question begins with a capital letter and ends with a question mark.' }),
  makeTopic('eng-comprehension', 'english', 'JSS2', 'Reading comprehension: finding the main idea', '25 min',
    'Learn to understand a passage instead of simply reading its words.',
    [
      'Comprehension means understanding what you read. In an examination, read the passage carefully before answering questions.',
      'The main idea is the most important point the writer wants you to understand. Supporting details explain, prove or give examples of that main idea.',
      'Read the questions and return to the relevant part of the passage. Answer from the passage, not from what you personally think is true.',
      'When a question asks for the meaning of a word “as used in the passage”, use the surrounding sentence to work out the meaning. A word can have different meanings in different situations.'
    ],
    ['Main idea = the central point of a passage.', 'Supporting details explain the main idea.', 'Use evidence from the passage.', 'Use context clues to understand unfamiliar words.'],
    'If a passage explains how regular exercise strengthens the heart, improves mood and builds stamina, its main idea may be the benefits of exercise.',
    ['Notice what the whole passage keeps discussing.', 'Look for repeated ideas or the point introduced in the opening.', 'Check whether your proposed main idea covers most of the passage.', 'Avoid choosing a small example as the main idea.'],
    ['Skimming for the general idea', 'Scanning for specific information', 'Context clues and vocabulary'],
    { question: 'A supporting detail in a passage mainly helps to…', options: ['change the topic', 'explain the main idea', 'replace the title', 'confuse the reader'], answer: 1, why: 'Supporting details give reasons, facts or examples that develop the main idea.' }),
  makeTopic('eng-parts-speech', 'english', 'JSS2', 'Parts of speech: verbs and adjectives', '25 min',
    'Learn how verbs show actions or states and adjectives describe nouns.',
    [
      'A verb is a word that expresses an action or a state. Examples of action verbs are run, write, eat and think. Forms of “be”, such as is, am and are, can show a state.',
      'An adjective describes a noun or pronoun. It can tell us what kind, which one or how many: a red bag, the first question, three books.',
      'In “The clever student solved a difficult problem”, clever describes student, difficult describes problem, and solved is the verb.',
      'Choose adjectives that make the meaning clear. In formal writing, avoid adding too many descriptive words that do not help the reader.'
    ],
    ['Verb = action or state word.', 'Adjective = describes a noun or pronoun.', 'Ask “What is happening?” to help find the verb.', 'Ask “What kind?” or “Which one?” to help find an adjective.'],
    '“The tired driver stopped.” Tired describes driver; stopped tells what the driver did.',
    ['Find the action or state: stopped.', 'Find the noun being described: driver.', 'Ask what kind of driver: tired.', 'Therefore, tired is an adjective and stopped is a verb.'],
    ['Action verbs and state verbs', 'Descriptive adjectives', 'Adjectives in sentences'],
    { question: 'In “The tall building collapsed”, which word is an adjective?', options: ['the', 'tall', 'building', 'collapsed'], answer: 1, why: 'Tall describes the noun building.' }),
  // MATHEMATICS — JSS1 foundations
  makeTopic('math-place-value', 'maths', 'JSS1', 'Whole numbers and place value', '25 min',
    'Understand how digits get their values from their positions.',
    [
      'Our number system uses ten digits: 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9. It is called a base-ten system because each position is ten times the value of the position to its right.',
      'In 4,582, the 4 means four thousands, the 5 means five hundreds, the 8 means eight tens and the 2 means two units.',
      'Expanded form shows the value of each digit: 4,582 = 4,000 + 500 + 80 + 2.',
      'When comparing whole numbers, first compare the number of digits. If they have the same number of digits, compare from the left until one digit is greater.'
    ],
    ['The place of a digit determines its value.', 'From right to left: units, tens, hundreds, thousands.', 'Expanded form separates the value of each digit.', 'A zero can hold a place, as in 3,045.'],
    'In 6,307, the 3 is in the hundreds place, so its value is 300.',
    ['Write the number: 6,307.', 'Read positions from right: 7 units, 0 tens, 3 hundreds, 6 thousands.', 'The value of 3 is 3 × 100 = 300.'],
    ['Reading and writing large numbers', 'Place value and digit value', 'Comparing and ordering numbers'],
    { question: 'What is the value of 7 in 5,724?', options: ['7', '70', '700', '7,000'], answer: 2, why: 'The 7 is in the hundreds position, so its value is 700.' }),
  makeTopic('math-fractions', 'maths', 'JSS1', 'Fractions: parts of a whole', '30 min',
    'Understand numerators, denominators and simple fraction operations.',
    [
      'A fraction represents part of a whole. In 3/5, the bottom number 5 is the denominator: it tells us that the whole is divided into five equal parts. The top number 3 is the numerator: it tells us how many of those parts we have.',
      'Equivalent fractions have the same value. For example, 1/2 = 2/4 = 3/6. Multiply or divide the numerator and denominator by the same non-zero number to create an equivalent fraction.',
      'To add or subtract fractions with the same denominator, add or subtract the numerators and keep the denominator. For different denominators, first find a common denominator.',
      'To multiply fractions, multiply the numerators together and the denominators together, then simplify where possible.'
    ],
    ['Numerator = top number; denominator = bottom number.', 'The denominator cannot be zero.', 'Equivalent fractions have equal values.', 'For addition and subtraction, use a common denominator.'],
    '1/4 + 2/4 = 3/4 because the denominators are already the same.',
    ['Keep the denominator 4.', 'Add the numerators: 1 + 2 = 3.', 'Write the answer as 3/4.'],
    ['Proper, improper and mixed fractions', 'Equivalent fractions', 'Adding and subtracting fractions'],
    { question: 'What is 1/3 + 1/3?', options: ['1/6', '2/3', '2/6', '1/3'], answer: 1, why: 'The denominators are equal, so add the numerators: (1 + 1)/3 = 2/3.' }),
  makeTopic('math-algebra-intro', 'maths', 'JSS2', 'Introduction to algebra', '30 min',
    'Learn how letters can stand for unknown numbers.',
    [
      'Algebra uses letters, called variables, to represent numbers. In x + 3, the letter x is a number we do not yet know.',
      'An expression has numbers, variables and operations but no equality sign. An equation says that two expressions are equal, for example x + 3 = 8.',
      'To solve x + 3 = 8, undo the addition by subtracting 3 from both sides. This gives x = 5.',
      'Whatever operation you perform on one side of an equation, perform on the other side too. This keeps the equation balanced.'
    ],
    ['Variable = a letter representing a number.', 'Expression = no equals sign.', 'Equation = contains an equals sign.', 'Use inverse operations to isolate the variable.'],
    'Solve 2x = 12. Divide both sides by 2, so x = 6.',
    ['Start with 2x = 12.', 'Divide the left side by 2 to leave x.', 'Divide the right side by 2: 12 ÷ 2 = 6.', 'Therefore x = 6.'],
    ['Variables and constants', 'Algebraic expressions', 'Simple linear equations'],
    { question: 'If x + 4 = 9, what is x?', options: ['3', '4', '5', '13'], answer: 2, why: 'Subtract 4 from both sides: x = 9 − 4 = 5.' }),
  makeTopic('math-percentages', 'maths', 'JSS3', 'Percentages', '30 min',
    'Understand percentages and calculate a percentage of a quantity.',
    [
      'Percent means “per hundred”. Therefore, 25% means 25 out of every 100, or 25/100.',
      'To find a percentage of a quantity, convert the percentage to a fraction or decimal and multiply. For example, 20% of 150 = 0.20 × 150.',
      'A percentage increase means add the increase to the original amount. A percentage decrease means subtract the decrease.',
      'Percentages are used in discounts, exam scores, interest, statistics and everyday money calculations.'
    ],
    ['Percent symbol: %.', 'p% of a quantity = (p ÷ 100) × quantity.', 'Convert 35% to 0.35 or 35/100.', 'A percentage change is compared with the original value.'],
    'Find 25% of 120: 25/100 × 120 = 30.',
    ['Write 25% as 25/100.', 'Multiply by 120: (25 × 120)/100.', 'Simplify: 25 × 1.2 = 30.', 'Answer: 30.'],
    ['Converting fractions and decimals to percentages', 'Percentage of a quantity', 'Percentage increase and decrease'],
    { question: 'What is 10% of 450?', options: ['4.5', '45', '90', '405'], answer: 1, why: '10/100 × 450 = 45.' }),
  // PHYSICS — foundational concepts
  makeTopic('phy-measurement', 'physics', 'SSS1', 'Physical quantities and measurement', '30 min',
    'Learn what Physics measures and how to use SI units.',
    [
      'Physics is the study of matter, energy and how they interact. It helps us explain events such as movement, heating, light, sound and electricity.',
      'A physical quantity is something that can be measured and written with a number and a unit. For example, a length may be 2 metres; 2 is the numerical value and metre is the unit.',
      'The International System of Units (SI) provides agreed standard units. Examples of base quantities include length (metre, m), mass (kilogram, kg) and time (second, s).',
      'A measuring instrument must suit the quantity. A ruler measures length, a balance measures mass and a stopwatch measures time. Read scales carefully and record units.'
    ],
    ['A measurement has a number and a unit.', 'Length: metre (m). Mass: kilogram (kg). Time: second (s).', 'Use an appropriate instrument.', 'Avoid writing a numerical answer without its unit.'],
    'A desk is 1.2 m long. The physical quantity is length; the value is 1.2; the unit is metre.',
    ['Identify what is being measured: length.', 'Read the instrument scale.', 'Write the numerical value: 1.2.', 'Attach the SI unit: m.'],
    ['Base and derived quantities', 'SI units and prefixes', 'Measuring instruments and errors'],
    { question: 'Which is the SI unit of time?', options: ['metre', 'kilogram', 'second', 'newton'], answer: 2, why: 'The SI base unit of time is the second (s).' }),
  makeTopic('phy-motion', 'physics', 'SSS1', 'Motion: distance, speed and time', '35 min',
    'Understand how to describe movement and calculate speed.',
    [
      'An object is in motion when its position changes with time compared with a reference point. A passenger sitting in a moving bus is at rest relative to the bus but moving relative to a person standing by the road.',
      'Distance is the total path travelled. Speed tells us how much distance is covered per unit time. Average speed = total distance ÷ total time.',
      'If a cyclist covers 100 metres in 20 seconds, average speed = 100 ÷ 20 = 5 metres per second (m/s).',
      'Always use consistent units. If distance is in kilometres and time is in hours, speed is in kilometres per hour (km/h).'
    ],
    ['Motion is change of position with time.', 'Speed = distance ÷ time.', 'SI unit of speed: m/s.', 'Distance is a scalar; displacement includes direction.'],
    'A car travels 150 km in 3 hours. Its average speed is 150 ÷ 3 = 50 km/h.',
    ['Write the formula: speed = distance ÷ time.', 'Substitute: speed = 150 km ÷ 3 h.', 'Divide: 150 ÷ 3 = 50.', 'Answer: 50 km/h.'],
    ['Distance and displacement', 'Speed and velocity', 'Distance-time graphs'],
    { question: 'A runner covers 60 m in 10 s. What is the average speed?', options: ['6 m/s', '10 m/s', '50 m/s', '600 m/s'], answer: 0, why: 'Speed = distance ÷ time = 60 ÷ 10 = 6 m/s.' }),
  makeTopic('phy-force', 'physics', 'SSS2', 'Force and Newton’s laws', '35 min',
    'Learn how pushes and pulls affect the motion of objects.',
    [
      'A force is a push or pull that can change an object’s motion, direction or shape. Force is measured in newtons (N).',
      'Newton’s first law says an object remains at rest or continues moving at constant velocity in a straight line unless acted on by a resultant external force. This tendency is called inertia.',
      'Newton’s second law connects resultant force, mass and acceleration: F = ma. A larger force produces greater acceleration for the same mass; a larger mass needs more force for the same acceleration.',
      'Newton’s third law says that when one object exerts a force on another, the second exerts an equal and opposite force on the first. The two forces act on different objects.'
    ],
    ['Force is measured in newtons (N).', 'Resultant force is the overall force after combining forces.', 'Newton’s second law: F = ma.', 'Action-reaction forces are equal and opposite and act on different bodies.'],
    'A 2 kg object accelerates at 3 m/s². F = ma = 2 × 3 = 6 N.',
    ['Identify mass: m = 2 kg.', 'Identify acceleration: a = 3 m/s².', 'Use F = ma.', 'F = 2 × 3 = 6 N.'],
    ['Types of forces', 'Inertia and Newton’s first law', 'Applying F = ma'],
    { question: 'What is the force on a 4 kg object accelerating at 2 m/s²?', options: ['2 N', '6 N', '8 N', '16 N'], answer: 2, why: 'F = ma = 4 × 2 = 8 N.' }),
  makeTopic('phy-energy', 'physics', 'SSS2', 'Work, energy and power', '35 min',
    'Understand work done, energy changes and power.',
    [
      'In Physics, work is done when a force causes displacement in the direction of the force. For a constant force in the same direction as movement, work done = force × distance.',
      'Energy is the ability to do work. Common forms include kinetic energy (energy of motion), gravitational potential energy (energy due to height), chemical energy and electrical energy.',
      'Power is the rate at which work is done or energy is transferred. Power = work done ÷ time. Its SI unit is the watt (W).',
      'Energy can be transferred from one form to another. In an ideal isolated system, total energy is conserved, although some may spread into less useful forms such as heat or sound.'
    ],
    ['Work = force × distance in the force direction.', 'Kinetic energy: energy of motion.', 'Power = work ÷ time.', 'SI unit of energy and work: joule (J); power: watt (W).'],
    'A force of 10 N moves a box 3 m in the same direction. Work = 10 × 3 = 30 J.',
    ['Write W = F × d.', 'Substitute F = 10 N and d = 3 m.', 'Multiply: 10 × 3 = 30.', 'Answer: 30 J.'],
    ['Work done', 'Kinetic and potential energy', 'Power and energy conservation'],
    { question: 'A machine does 100 J of work in 5 s. What is its power?', options: ['5 W', '20 W', '50 W', '500 W'], answer: 1, why: 'Power = work ÷ time = 100 ÷ 5 = 20 W.' }),
  // CHEMISTRY — foundational concepts
  makeTopic('chem-matter', 'chemistry', 'SSS1', 'Matter and its states', '30 min',
    'Learn what matter is and how solids, liquids and gases differ.',
    [
      'Chemistry is the study of substances: what they are made of, their properties and how they change. Matter is anything that has mass and occupies space.',
      'A solid has a fairly fixed shape and volume because its particles are close together and vibrate around fixed positions. A liquid has a fixed volume but takes the shape of its container. Its particles can move past one another.',
      'A gas has no fixed shape or volume. Its particles are far apart and move freely, spreading to fill the container.',
      'Heating can cause melting (solid to liquid), boiling or evaporation (liquid to gas). Cooling can cause condensation (gas to liquid) and freezing (liquid to solid).'
    ],
    ['Matter has mass and occupies space.', 'Solid: fixed shape and volume.', 'Liquid: fixed volume, takes container shape.', 'Gas: no fixed shape or volume.', 'Changes of state are physical changes when no new substance is formed.'],
    'Ice melts into liquid water. This is a change of state; the substance remains water.',
    ['Ice is solid water.', 'Heating gives particles more energy.', 'The solid structure breaks down and the ice melts.', 'Liquid water is still H₂O.'],
    ['Particle model of matter', 'Properties of solids, liquids and gases', 'Melting, boiling, freezing and condensation'],
    { question: 'Which state of matter has a fixed volume but no fixed shape?', options: ['solid', 'liquid', 'gas', 'vapour only'], answer: 1, why: 'A liquid keeps its volume but takes the shape of its container.' }),
  makeTopic('chem-elements-mixtures', 'chemistry', 'SSS1', 'Elements, compounds and mixtures', '35 min',
    'Learn the difference between pure substances and mixtures.',
    [
      'An element is a pure substance containing only one type of atom. Examples include iron, oxygen and copper.',
      'A compound contains atoms of two or more different elements chemically joined in a fixed ratio. Water (H₂O) is a compound made from hydrogen and oxygen.',
      'A mixture contains two or more substances physically combined, not chemically joined. The substances can usually be separated by physical methods. Air and salt water are mixtures.',
      'A compound often has properties different from the elements that form it. A mixture usually retains many of the properties of its components.'
    ],
    ['Element: one type of atom.', 'Compound: elements chemically joined in a fixed ratio.', 'Mixture: substances physically combined in any proportion.', 'Mixtures can be separated by physical methods such as filtration or distillation.'],
    'Salt water is a mixture because salt and water are physically combined and can be separated by evaporation or distillation.',
    ['Identify the substances present: salt and water.', 'They are not chemically bonded to make a new compound.', 'The salt can be recovered by evaporating the water.', 'Therefore, salt water is a mixture.'],
    ['Symbols of elements', 'Chemical formulae of compounds', 'Homogeneous and heterogeneous mixtures'],
    { question: 'Which statement describes a compound?', options: ['It contains only one type of atom.', 'Its components are physically mixed.', 'Different elements are chemically joined.', 'It can always be separated by filtration.'], answer: 2, why: 'A compound is formed when different elements are chemically bonded in a fixed ratio.' }),
  makeTopic('chem-atoms', 'chemistry', 'SSS1', 'The atom: protons, neutrons and electrons', '35 min',
    'Understand the basic structure of an atom.',
    [
      'An atom is the smallest unit of an element that retains that element’s chemical identity. It has a tiny central nucleus containing protons and usually neutrons, with electrons in regions around the nucleus.',
      'A proton has a positive charge (+1), a neutron has no charge (0), and an electron has a negative charge (−1). Protons and neutrons have much greater mass than electrons.',
      'The atomic number is the number of protons in an atom. In a neutral atom, the number of electrons equals the number of protons.',
      'The mass number is the total number of protons and neutrons. Therefore, number of neutrons = mass number − atomic number.'
    ],
    ['Proton: positive; neutron: neutral; electron: negative.', 'The nucleus contains protons and neutrons.', 'Atomic number = number of protons.', 'Mass number = protons + neutrons.', 'Neutral atom: protons = electrons.'],
    'A neutral sodium atom has atomic number 11 and mass number 23. It has 11 protons, 11 electrons and 12 neutrons.',
    ['Protons = atomic number = 11.', 'Electrons = 11 because the atom is neutral.', 'Neutrons = mass number − atomic number = 23 − 11 = 12.'],
    ['Subatomic particles and their charges', 'Atomic number and mass number', 'Isotopes (introductory idea)'],
    { question: 'An atom has atomic number 8 and mass number 16. How many neutrons does it have?', options: ['8', '16', '24', '2'], answer: 0, why: 'Neutrons = mass number − atomic number = 16 − 8 = 8.' }),
  makeTopic('chem-separation', 'chemistry', 'SSS2', 'Separating mixtures', '35 min',
    'Choose suitable methods for separating substances in a mixture.',
    [
      'Mixtures can often be separated because their components have different physical properties, such as particle size, solubility, boiling point or magnetism.',
      'Filtration separates an insoluble solid from a liquid. The solid left on the filter paper is the residue; the liquid that passes through is the filtrate.',
      'Evaporation can recover a dissolved solid from a solution. Crystallisation is used when crystals of the dissolved substance are wanted. Simple distillation can recover a solvent from a solution.',
      'A separating funnel can separate immiscible liquids, such as oil and water. Magnetic separation can remove magnetic materials from non-magnetic materials.'
    ],
    ['Filtration: insoluble solid + liquid.', 'Evaporation/crystallisation: recover dissolved solid.', 'Simple distillation: recover a solvent.', 'Separating funnel: immiscible liquids.', 'Magnetic separation: magnetic and non-magnetic solids.'],
    'To obtain clean water from muddy water, use filtration to remove insoluble mud. Filtration alone does not remove dissolved salt.',
    ['Pour the mixture through filter paper.', 'Mud particles are trapped as residue.', 'Water passes through as filtrate.', 'Use distillation if dissolved substances must also be removed from the water.'],
    ['Filtration and residue', 'Evaporation and crystallisation', 'Distillation and separating funnel'],
    { question: 'Which method is best for separating sand from water?', options: ['filtration', 'distillation only', 'chromatography', 'magnetic separation'], answer: 0, why: 'Sand is insoluble in water, so filtration traps the sand and lets water pass through.' })
];

export const roadmap = {
  english: {
    'JSS1': ['Nouns: naming words', 'Building simple sentences', 'Pronouns and verbs', 'Punctuation and capitalisation', 'Reading aloud and vocabulary'],
    'JSS2': ['Reading comprehension: finding the main idea', 'Parts of speech: verbs and adjectives', 'Tenses and concord', 'Paragraph writing', 'Synonyms and antonyms'],
    'JSS3': ['Parts of a paragraph', 'Formal and informal letters', 'Summary skills', 'Oral English foundations', 'Figures of speech'],
    'SSS1': ['Phrases and clauses', 'Sentence types and patterns', 'Essay writing', 'Comprehension skills', 'Speech sounds'],
    'SSS2': ['Concord and grammatical accuracy', 'Register and vocabulary development', 'Summary writing', 'Literary devices', 'Oral English: vowels and consonants'],
    'SSS3': ['Advanced comprehension', 'Advanced summary', 'Lexis and structure', 'Oral English and stress', 'UTME Use of English practice']
  },
  maths: {
    'JSS1': ['Whole numbers and place value', 'Fractions: parts of a whole', 'Decimals and basic operations', 'Factors and multiples', 'Basic geometry'],
    'JSS2': ['Introduction to algebra', 'Ratio and proportion', 'Directed numbers', 'Angles and polygons', 'Perimeter and area'],
    'JSS3': ['Percentages', 'Linear equations', 'Statistics and averages', 'Pythagoras introduction', 'Probability foundations'],
    'SSS1': ['Sets and number bases', 'Indices and logarithms', 'Algebraic processes', 'Coordinate geometry', 'Trigonometric ratios'],
    'SSS2': ['Quadratic equations', 'Sequences and series', 'Differentiation foundations', 'Circle geometry', 'Statistics'],
    'SSS3': ['Integration foundations', 'Advanced trigonometry', 'Vectors and transformations', 'Probability distributions', 'UTME mathematics revision']
  },
  physics: {
    'SSS1': ['Physical quantities and measurement', 'Motion: distance, speed and time', 'Scalars and vectors', 'Density and pressure', 'Heat and temperature'],
    'SSS2': ['Force and Newton’s laws', 'Work, energy and power', 'Waves and sound', 'Light and reflection', 'Electric current'],
    'SSS3': ['Electrostatics', 'Magnetism and electromagnetic induction', 'Simple machines', 'Nuclear physics', 'UTME physics revision']
  },
  chemistry: {
    'SSS1': ['Matter and its states', 'Elements, compounds and mixtures', 'The atom: protons, neutrons and electrons', 'Chemical symbols and formulae', 'Periodic table foundations'],
    'SSS2': ['Separating mixtures', 'Chemical bonding', 'Acids, bases and salts', 'Mole concept foundations', 'Rates of reaction'],
    'SSS3': ['Oxidation and reduction', 'Organic chemistry foundations', 'Electrolysis', 'Chemical equilibrium', 'UTME chemistry revision']
  }
};

export const practiceQuestions = lessons.map((lesson) => ({
  subject: lesson.subject,
  topicId: lesson.id,
  topic: lesson.title,
  ...lesson.quiz
}));
