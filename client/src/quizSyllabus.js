// Chapter lists for every class and subject. The Quiz tab reads from here so
// a chapter can never come from another class or another subject group.

const SCHOOL9_MATHS = [
  'Number Systems',
  'Polynomials',
  'Coordinate Geometry',
  'Linear Equations in Two Variables',
  'Triangles',
  'Quadrilaterals',
  'Circles',
  'Heron\u2019s Formula',
  'Statistics and Probability',
]

const SCHOOL9_SCIENCE = [
  'Matter in Our Surroundings',
  'Is Matter Around Us Pure',
  'Atoms and Molecules',
  'Structure of the Atom',
  'The Fundamental Unit of Life',
  'Tissues',
  'Motion',
  'Force and Laws of Motion',
  'Gravitation',
  'Electricity',
]

const SCHOOL9_SOCIAL = [
  'The French Revolution',
  'Nazism and the Rise of Hitler',
  'Socialism in Europe and the Russian Revolution',
  'Resources and Development',
  'Water Resources',
  'Power Sharing',
  'Money and Credit',
]

const SCHOOL_ENGLISH = [
  'Reading Comprehension',
  'Grammar and Tenses',
  'Formal Letter Writing',
  'Prose Literature',
  'Poetry Analysis',
]

const PHYSICS = [
  'Units and Measurements',
  'Motion in a Straight Line',
  'Laws of Motion',
  'Work Energy and Power',
  'System of Particles and Rotational Motion',
  'Gravitation',
  'Thermodynamics',
  'Oscillations',
  'Waves',
  'Current Electricity',
]

const CHEMISTRY = [
  'Some Basic Concepts of Chemistry',
  'Structure of Atom',
  'Chemical Bonding and Molecular Structure',
  'Thermodynamics',
  'Equilibrium',
  'Redox Reactions',
  'Organic Chemistry: Basic Principles',
  'Hydrocarbons',
  'The p-Block Elements',
]

const MATHS11 = [
  'Sets',
  'Relations and Functions',
  'Trigonometric Functions',
  'Complex Numbers and Quadratic Equations',
  'Permutations and Combinations',
  'Binomial Theorem',
  'Sequences and Series',
  'Straight Lines',
]

const BIOLOGY = [
  'The Living World',
  'Biological Classification',
  'Plant Kingdom',
  'Animal Kingdom',
  'Morphology of Flowering Plants',
  'Cell: The Unit of Life',
  'Biomolecules',
  'Human Physiology',
  'Genetics and Evolution',
]

const COMPUTER_SCIENCE = [
  'Python Programming Fundamentals',
  'Data Structures in Python',
  'Database Concepts and SQL',
  'Computer Networks',
  'Boolean Logic and Digital Systems',
]

const ACCOUNTANCY = [
  'Theory Base of Accounting',
  'Recording of Transactions',
  'Bank Reconciliation Statement',
  'Depreciation and Provisions',
  'Financial Statements of Sole Proprietorship',
  'Accounting for Partnership Firms',
  'Company Accounts',
  'Cash Flow Statement',
]

const BUSINESS = [
  'Nature and Purpose of Business',
  'Forms of Business Organisation',
  'Public Private Partnership',
  'Business Environment',
  'Planning',
  'Organising',
  'Marketing Management',
  'Consumer Protection',
]

const ECONOMICS = [
  'Introduction to Economics',
  'Consumer Equilibrium',
  'Demand and Supply',
  'Production and Costs',
  'Forms of Market',
  'National Income Accounting',
  'Money and Banking',
  'Government Budget and the Economy',
]

const HISTORY = [
  'The Rise of Nationalism in Europe',
  'Nationalism in India',
  'The Making of a Global World',
  'The Age of Industrialisation',
  'Cities and the Modern World',
  'Colonialism and the Countryside',
  'Understanding Partition',
]

const POLITICAL = [
  'Constitution: Why and How',
  'Rights in the Indian Constitution',
  'Election and Representation',
  'Executive and Judiciary',
  'Federalism',
  'Political Theory: Freedom and Equality',
]

const GEOGRAPHY = [
  'Geography as a Discipline',
  'The Origin and Evolution of the Earth',
  'Interior of the Earth',
  'Atmosphere and Weather',
  'Water in the Atmosphere',
  'Life on the Earth',
  'Population and Migration',
]

const SENIOR = {
  Physics: PHYSICS,
  Chemistry: CHEMISTRY,
  Mathematics: MATHS11,
  Biology: BIOLOGY,
  'Computer Science': COMPUTER_SCIENCE,
  Accountancy: ACCOUNTANCY,
  'Business Studies': BUSINESS,
  Economics: ECONOMICS,
  History: HISTORY,
  'Political Science': POLITICAL,
  Geography: GEOGRAPHY,
  English: SCHOOL_ENGLISH,
}

const SCHOOL = {
  Mathematics: SCHOOL9_MATHS,
  Science: SCHOOL9_SCIENCE,
  'Social Science': SCHOOL9_SOCIAL,
  English: SCHOOL_ENGLISH,
}

// Class 9 and 10 use one combined Science and one combined Social Science book,
// so the stream subjects point at those combined chapter lists.
const JUNIOR = {
  ...SCHOOL,
  Physics: SCHOOL9_SCIENCE,
  Chemistry: SCHOOL9_SCIENCE,
  Biology: SCHOOL9_SCIENCE,
  History: SCHOOL9_SOCIAL,
  'Political Science': SCHOOL9_SOCIAL,
  Geography: SCHOOL9_SOCIAL,
}

const COLLEGE = {
  'Computer Science': [
    'Data Structures and Algorithms',
    'Operating Systems',
    'Database Management Systems',
    'Computer Networks',
    'Object-Oriented Programming',
  ],
  'Commerce & Management': [
    'Financial Accounting',
    'Corporate Law',
    'Cost and Management Accounting',
    'Organizational Behavior',
    'Financial Management',
  ],
  'Science & Engineering': [
    'Engineering Mathematics',
    'Applied Physics',
    'Organic & Analytical Chemistry',
    'Cell & Molecular Biology',
    'Environmental Science',
  ],
  'Arts & Humanities': [
    'Modern World History',
    'Political Theory',
    'Macroeconomics Principles',
    'Sociological Thought',
    'Academic Writing',
  ],
}

const COLLEGE_ALIASES = {
  Physics: 'Science & Engineering',
  Chemistry: 'Science & Engineering',
  Mathematics: 'Science & Engineering',
  Biology: 'Science & Engineering',
  'Computer Science': 'Computer Science',
  Accountancy: 'Commerce & Management',
  'Business Studies': 'Commerce & Management',
  Economics: 'Commerce & Management',
  History: 'Arts & Humanities',
  'Political Science': 'Arts & Humanities',
  Geography: 'Arts & Humanities',
  English: 'Arts & Humanities',
}

function normalise(name) {
  return String(name || '').trim().toLowerCase()
}

function findKey(book, name) {
  const wanted = normalise(name)
  return Object.keys(book).find((key) => normalise(key) === wanted) || ''
}

/** Chapter list for one class and subject. Unknown pairs get an empty list. */
export function chaptersFor(grade, subjectName) {
  const subject = String(subjectName || '').trim()
  if (!subject) return []

  if (grade === 'Class 9' || grade === 'Class 10') {
    const key = findKey(JUNIOR, subject)
    if (key) return [...JUNIOR[key]]
    // Subjects without a junior book (Accountancy, Computer Science) use the
    // Class 11 chapters, so a junior student is never left with an empty list.
    const seniorKey = findKey(SENIOR, subject)
    return seniorKey ? [...SENIOR[seniorKey]] : []
  }

  if (grade === 'Class 11' || grade === 'Class 12') {
    const key = findKey(SENIOR, subject)
    return key ? [...SENIOR[key]] : []
  }

  if (grade === 'Undergraduate') {
    const aliasKey = findKey(COLLEGE_ALIASES, subject)
    const group = aliasKey ? COLLEGE_ALIASES[aliasKey] : ''
    const direct = findKey(COLLEGE, subject)
    if (direct) return [...COLLEGE[direct]]
    return group ? [...COLLEGE[group]] : []
  }

  return []
}
