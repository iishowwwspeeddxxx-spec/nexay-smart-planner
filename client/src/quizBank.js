/* Built-in chapter questions. Each question has four options, the index of the
   right option and a short explanation. Names match the subject names that the
   combinations in store.js load. */

const q = (question, options, answer, explanation) => ({ question, options, answer, explanation })

export const QUIZ_BANK = {
  Physics: [
    {
      chapter: 'Units and Measurements',
      questions: [
        q(
          'Which of these is an SI base unit?',
          ['Newton', 'Kilogram', 'Joule', 'Watt'],
          1,
          'The kilogram is one of the seven SI base units. The others name derived quantities.',
        ),
        q(
          'A student writes a length as 4.20 m. How many significant figures does it have?',
          ['Two', 'Three', 'Four', 'One'],
          1,
          'Trailing zeros after the decimal point count, so 4, 2 and 0 give three significant figures.',
        ),
        q(
          'What is the dimensional formula of speed?',
          ['LT⁻¹', 'LT⁻²', 'L²T⁻¹', 'LT'],
          0,
          'Speed is length divided by time, so its dimensions are length times inverse time.',
        ),
        q(
          'Which instrument measures the diameter of a thin wire most precisely?',
          ['Metre scale', 'Screw gauge', 'Measuring tape', 'Spring balance'],
          1,
          'A screw gauge reads to 0.01 mm, which is finer than a scale or tape.',
        ),
      ],
    },
    {
      chapter: 'Laws of Motion',
      questions: [
        q(
          'A book rests on a table. Which force balances its weight?',
          ['Friction', 'Normal force', 'Tension', 'Air resistance'],
          1,
          'The table pushes up with the normal force, equal to the weight when the book is at rest.',
        ),
        q(
          'What does Newton’s first law describe?',
          ['Action and reaction', 'Inertia', 'Gravity', 'Momentum change'],
          1,
          'An object keeps its state of rest or motion unless a net force acts. This is inertia.',
        ),
        q(
          'A 2 kg object accelerates at 3 m/s². What net force acts on it?',
          ['1.5 N', '5 N', '6 N', '9 N'],
          2,
          'Force equals mass times acceleration, so 2 kg × 3 m/s² gives 6 N.',
        ),
        q(
          'Why do passengers move forward when a bus stops suddenly?',
          ['Their weight increases', 'Inertia keeps them moving', 'Gravity pulls them forward', 'Friction pushes them'],
          1,
          'Their bodies keep the bus’s forward motion until a force slows them, which is inertia.',
        ),
      ],
    },
  ],
  Chemistry: [
    {
      chapter: 'Chemical Bonding',
      questions: [
        q(
          'Which bond forms when electrons are shared between atoms?',
          ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'],
          1,
          'Shared electron pairs make a covalent bond. Ionic bonds transfer electrons.',
        ),
        q(
          'What shape does a methane molecule have?',
          ['Linear', 'Tetrahedral', 'Trigonal planar', 'Bent'],
          1,
          'The four bonding pairs around carbon spread out into a tetrahedron.',
        ),
        q(
          'Which element has the highest electronegativity?',
          ['Oxygen', 'Chlorine', 'Fluorine', 'Nitrogen'],
          2,
          'Fluorine sits at the top right of the periodic table and pulls electrons most strongly.',
        ),
        q(
          'Sodium chloride conducts electricity when',
          ['solid', 'molten', 'dry', 'frozen'],
          1,
          'Melting frees the ions, so they can carry charge through the liquid.',
        ),
      ],
    },
    {
      chapter: 'Organic Chemistry Basics',
      questions: [
        q(
          'What is the general formula of alkanes?',
          ['CnH2n', 'CnH2n+2', 'CnH2n-2', 'CnHn'],
          1,
          'Alkanes are saturated, so they carry the maximum number of hydrogen atoms.',
        ),
        q(
          'Which functional group makes a compound an alcohol?',
          ['–COOH', '–OH', '–CHO', '–NH2'],
          1,
          'The hydroxyl group –OH marks an alcohol. –COOH marks a carboxylic acid.',
        ),
        q(
          'How many carbon atoms are in butane?',
          ['Two', 'Three', 'Four', 'Five'],
          2,
          'The prefix but- means four carbon atoms in the chain.',
        ),
        q(
          'What happens when ethene reacts with bromine water?',
          ['The colour deepens', 'The colour disappears', 'A salt forms', 'Nothing happens'],
          1,
          'The double bond adds bromine, so the orange colour of bromine water fades.',
        ),
      ],
    },
  ],
  Mathematics: [
    {
      chapter: 'Relations and Functions',
      questions: [
        q(
          'A function maps every input to',
          ['two outputs', 'exactly one output', 'no output', 'any number of outputs'],
          1,
          'A function gives one output for each input. Two outputs for one input is not a function.',
        ),
        q(
          'If f(x) = 2x + 3, what is f(4)?',
          ['7', '9', '11', '14'],
          2,
          'Put 4 in place of x: 2 × 4 + 3 gives 11.',
        ),
        q(
          'What is the domain of f(x) = 1/x?',
          ['All real numbers', 'All real numbers except 0', 'Only positive numbers', 'Only integers'],
          1,
          'Division by zero is not defined, so zero is left out of the domain.',
        ),
        q(
          'A relation where each element of the range comes from one element of the domain is',
          ['one-one', 'many-one', 'one-many', 'many-many'],
          0,
          'One-one means no two inputs share an output.',
        ),
      ],
    },
    {
      chapter: 'Trigonometric Functions',
      questions: [
        q(
          'What is the value of sin 30°?',
          ['1/2', '√3/2', '1', '1/√2'],
          0,
          'The sine of 30 degrees is one half.',
        ),
        q(
          'What is the period of sin x?',
          ['π/2', 'π', '2π', '4π'],
          2,
          'The sine curve repeats after a full turn of 2π radians.',
        ),
        q(
          'Which identity is correct?',
          ['sin²x + cos²x = 1', 'sin²x − cos²x = 1', 'sin x + cos x = 1', 'tan x = sin x cos x'],
          0,
          'This is the Pythagorean identity for every angle x.',
        ),
        q(
          'What is tan 45°?',
          ['0', '1/2', '1', '√3'],
          2,
          'Sine and cosine of 45 degrees are equal, so their ratio is 1.',
        ),
      ],
    },
  ],
  Biology: [
    {
      chapter: 'Cell Structure and Function',
      questions: [
        q(
          'Which organelle makes ATP for the cell?',
          ['Ribosome', 'Mitochondrion', 'Golgi body', 'Lysosome'],
          1,
          'The mitochondrion carries out respiration and releases energy as ATP.',
        ),
        q(
          'Which structure controls what enters and leaves a cell?',
          ['Cell wall', 'Nucleus', 'Cell membrane', 'Vacuole'],
          2,
          'The cell membrane is selectively permeable, so it controls movement in and out.',
        ),
        q(
          'Where does protein synthesis begin?',
          ['Ribosome', 'Centriole', 'Chloroplast', 'Nucleolus'],
          0,
          'Ribosomes read mRNA and join amino acids into a protein chain.',
        ),
        q(
          'Which cell part is found in plant cells but not in animal cells?',
          ['Nucleus', 'Chloroplast', 'Mitochondrion', 'Ribosome'],
          1,
          'Chloroplasts carry out photosynthesis and occur in plant cells.',
        ),
      ],
    },
    {
      chapter: 'Human Physiology',
      questions: [
        q(
          'Which blood cells carry oxygen?',
          ['White blood cells', 'Platelets', 'Red blood cells', 'Plasma cells'],
          2,
          'Red blood cells hold haemoglobin, which binds oxygen.',
        ),
        q(
          'Which organ filters waste from the blood?',
          ['Liver', 'Kidney', 'Pancreas', 'Spleen'],
          1,
          'The kidneys remove urea and extra water to make urine.',
        ),
        q(
          'Where does most nutrient absorption happen?',
          ['Stomach', 'Large intestine', 'Small intestine', 'Oesophagus'],
          2,
          'The small intestine has villi that absorb most digested nutrients.',
        ),
        q(
          'Which gas do humans breathe out in the largest amount?',
          ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
          1,
          'Exhaled air is mostly nitrogen, as it is in the air we breathe in.',
        ),
      ],
    },
  ],
  'Computer Science': [
    {
      chapter: 'Python Fundamentals',
      questions: [
        q(
          'Which keyword starts a function in Python?',
          ['func', 'def', 'function', 'void'],
          1,
          'Python defines a function with the def keyword.',
        ),
        q(
          'What does len("NEXAY") return?',
          ['4', '5', '6', 'An error'],
          1,
          'The string has five characters, so len returns 5.',
        ),
        q(
          'Which type holds the value True?',
          ['int', 'str', 'bool', 'float'],
          2,
          'True and False are values of the bool type.',
        ),
        q(
          'What does range(3) produce?',
          ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3', '3, 2, 1'],
          1,
          'range starts at 0 by default and stops before the given number.',
        ),
      ],
    },
    {
      chapter: 'Data Structures in Python',
      questions: [
        q(
          'Which structure stores key and value pairs?',
          ['List', 'Tuple', 'Dictionary', 'Set'],
          2,
          'A dictionary maps keys to values.',
        ),
        q(
          'Which of these is immutable?',
          ['List', 'Dictionary', 'Set', 'Tuple'],
          3,
          'A tuple cannot be changed after it is made.',
        ),
        q(
          'How do you read the first item of the list marks?',
          ['marks[1]', 'marks[0]', 'marks.first', 'marks(0)'],
          1,
          'Python counts from 0, so the first item has index 0.',
        ),
        q(
          'What does the append method do to a list?',
          ['Sorts it', 'Copies it', 'Adds an item at the end', 'Removes the last item'],
          2,
          'append adds one item to the end of the list.',
        ),
      ],
    },
  ],
  English: [
    {
      chapter: 'Poetry Analysis',
      questions: [
        q(
          'What is a simile?',
          ['A direct comparison with like or as', 'A repeated sound', 'A rhyming pair', 'An exaggeration'],
          0,
          'A simile compares two things using like or as.',
        ),
        q(
          'The pattern of stressed and unstressed beats in a line is called',
          ['rhyme', 'metre', 'imagery', 'tone'],
          1,
          'Metre is the measured rhythm of a line.',
        ),
        q(
          'What does personification give to an object?',
          ['A price', 'A human quality', 'A fixed shape', 'A colour'],
          1,
          'Personification gives human traits to a thing or idea.',
        ),
        q(
          'The feeling a poem creates in a reader is its',
          ['mood', 'plot', 'setting', 'stanza'],
          0,
          'Mood is the emotion the writing stirs in the reader.',
        ),
      ],
    },
    {
      chapter: 'Grammar and Composition',
      questions: [
        q(
          'Choose the correct sentence.',
          ['She go to school daily', 'She goes to school daily', 'She going to school daily', 'She gone to school daily'],
          1,
          'With she in the present simple, the verb takes -s: she goes.',
        ),
        q(
          'What is the past tense of write?',
          ['writed', 'written', 'wrote', 'writing'],
          2,
          'Write is irregular. Its past tense is wrote and its past participle is written.',
        ),
        q(
          'Which sentence uses the apostrophe correctly?',
          ['The students books', 'The students’ books', 'The student’s are here', 'The book’s are new'],
          1,
          'The apostrophe after the plural s shows that the books belong to the students.',
        ),
        q(
          'A short piece that states one clear opinion is a',
          ['report', 'paragraph', 'summary', 'letter'],
          1,
          'A paragraph develops one idea, which can be an opinion with support.',
        ),
      ],
    },
  ],
  Accountancy: [
    {
      chapter: 'Journal and Ledger',
      questions: [
        q(
          'Which account is debited when cash comes into the business?',
          ['Cash account', 'Capital account', 'Sales account', 'Drawings account'],
          0,
          'Cash is an asset. When it increases, the cash account is debited.',
        ),
        q(
          'What is the rule for a nominal account?',
          ['Debit what comes in', 'Debit all expenses and losses', 'Debit the giver', 'Debit the receiver'],
          1,
          'Nominal accounts take expenses and losses on the debit side and incomes on the credit side.',
        ),
        q(
          'A journal is a book of',
          ['final accounts', 'original entry', 'second entry', 'ledger balances'],
          1,
          'Transactions are first recorded in the journal, so it is the book of original entry.',
        ),
        q(
          'A trial balance checks',
          ['profit', 'arithmetic accuracy', 'stock value', 'cash flow'],
          1,
          'If total debits equal total credits, the ledger arithmetic is likely correct.',
        ),
      ],
    },
    {
      chapter: 'Financial Statements',
      questions: [
        q(
          'Which statement shows assets and liabilities?',
          ['Trading account', 'Balance sheet', 'Profit and loss account', 'Cash book'],
          1,
          'The balance sheet lists what the business owns and owes on a date.',
        ),
        q(
          'Gross profit equals',
          ['Sales − cost of goods sold', 'Sales − all expenses', 'Capital − drawings', 'Assets − liabilities'],
          0,
          'Gross profit is sales revenue minus the direct cost of the goods sold.',
        ),
        q(
          'Stock at the end of the year is shown in',
          ['the trading account and balance sheet', 'only the cash book', 'only the journal', 'the capital account'],
          0,
          'Closing stock reduces cost of goods sold and appears as a current asset.',
        ),
        q(
          'Which item is a current liability?',
          ['Machinery', 'Creditors', 'Building', 'Goodwill'],
          1,
          'Creditors must be paid within a year, so they are a current liability.',
        ),
      ],
    },
  ],
  'Business Studies': [
    {
      chapter: 'Nature and Scope of Business',
      questions: [
        q(
          'What is the main aim of a business?',
          ['Charity only', 'Profit with service', 'Government control', 'Avoiding trade'],
          1,
          'A business earns profit by meeting the needs of customers.',
        ),
        q(
          'Which activity is a business activity?',
          ['Cooking for family', 'Selling clothes in a shop', 'Helping a neighbour for free', 'Hobbies at home'],
          1,
          'A shop sells goods for money, so it is an economic activity.',
        ),
        q(
          'Which is an example of an industry?',
          ['Retail shop', 'Textile mill', 'Law firm', 'Bank'],
          1,
          'A mill produces goods, so it belongs to industry rather than trade.',
        ),
        q(
          'Business risk means',
          ['guaranteed loss', 'uncertainty of returns', 'fixed income', 'no investment'],
          1,
          'The result of a business is not certain, so the owner carries risk.',
        ),
      ],
    },
    {
      chapter: 'Management Principles',
      questions: [
        q(
          'Who is called the father of scientific management?',
          ['Henry Fayol', 'F. W. Taylor', 'Peter Drucker', 'Elton Mayo'],
          1,
          'Taylor studied work methods and founded scientific management.',
        ),
        q(
          'Which principle says one person should have one boss?',
          ['Unity of command', 'Division of work', 'Equity', 'Order'],
          0,
          'Unity of command avoids confusion by giving each worker one authority.',
        ),
        q(
          'Planning means',
          ['doing work fast', 'deciding in advance what to do', 'checking results', 'hiring staff'],
          1,
          'Planning sets goals and the steps to reach them before work starts.',
        ),
        q(
          'Which function of management compares results with plans?',
          ['Planning', 'Staffing', 'Controlling', 'Directing'],
          2,
          'Controlling measures performance against the plan and corrects gaps.',
        ),
      ],
    },
  ],
  Economics: [
    {
      chapter: 'Demand and Supply',
      questions: [
        q(
          'When price rises, demand usually',
          ['rises', 'falls', 'stays the same', 'doubles'],
          1,
          'With the law of demand, a higher price lowers the quantity demanded.',
        ),
        q(
          'What happens at the equilibrium price?',
          ['Demand exceeds supply', 'Supply exceeds demand', 'Demand equals supply', 'Price is zero'],
          2,
          'At equilibrium the quantity demanded equals the quantity supplied.',
        ),
        q(
          'A rise in the price of tea is likely to',
          ['raise the demand for coffee', 'lower the demand for coffee', 'leave coffee demand unchanged', 'stop coffee sales'],
          0,
          'Tea and coffee are substitutes, so costlier tea pushes buyers to coffee.',
        ),
        q(
          'A supply curve normally slopes',
          ['upward', 'downward', 'flat', 'in a circle'],
          0,
          'Sellers offer more at higher prices, so the supply curve rises to the right.',
        ),
      ],
    },
    {
      chapter: 'National Income',
      questions: [
        q(
          'GDP measures',
          ['income of one person', 'output within a country', 'exports only', 'tax revenue'],
          1,
          'Gross domestic product is the value of all final goods and services made inside a country.',
        ),
        q(
          'Which method adds all spending in the economy?',
          ['Income method', 'Expenditure method', 'Product method', 'Tax method'],
          1,
          'The expenditure method adds consumption, investment, government spending and net exports.',
        ),
        q(
          'Nominal GDP uses',
          ['constant prices', 'current prices', 'only export prices', 'prices from a base year'],
          1,
          'Nominal GDP is valued at the prices of the year being measured.',
        ),
        q(
          'Double counting is avoided by counting',
          ['all sales', 'only final goods', 'raw materials', 'intermediate goods'],
          1,
          'Final goods are counted once so the same value is not added twice.',
        ),
      ],
    },
  ],
  History: [
    {
      chapter: 'The Cold War',
      questions: [
        q(
          'The Cold War was mainly between the United States and',
          ['China', 'The Soviet Union', 'France', 'Japan'],
          1,
          'The United States and the Soviet Union led rival blocs after 1945.',
        ),
        q(
          'The Berlin Wall fell in',
          ['1961', '1979', '1989', '1991'],
          2,
          'The wall opened in November 1989 as Soviet control weakened.',
        ),
        q(
          'Which plan funded the rebuilding of Western Europe?',
          ['Marshall Plan', 'Schlieffen Plan', 'Five Year Plan', 'Warsaw Plan'],
          0,
          'The Marshall Plan sent American aid to Western Europe after the war.',
        ),
        q(
          'NATO was formed as a',
          ['trade union', 'military alliance', 'court', 'trade agreement'],
          1,
          'NATO is a military alliance formed in 1949.',
        ),
      ],
    },
    {
      chapter: 'The Indian National Movement',
      questions: [
        q(
          'The Indian National Congress was founded in',
          ['1857', '1885', '1905', '1919'],
          1,
          'The Congress held its first session in 1885.',
        ),
        q(
          'The Salt March of 1930 was led by',
          ['Subhas Chandra Bose', 'Mahatma Gandhi', 'Jawaharlal Nehru', 'Bal Gangadhar Tilak'],
          1,
          'Gandhi walked to Dandi to protest against the salt tax.',
        ),
        q(
          'The partition of Bengal took place in',
          ['1905', '1911', '1919', '1935'],
          0,
          'Lord Curzon split Bengal in 1905, which caused wide protest.',
        ),
        q(
          'The Rowlatt Act of 1919 allowed',
          ['free speech', 'detention without trial', 'new elections', 'land reform'],
          1,
          'The act let the government jail people without a trial, which caused anger.',
        ),
      ],
    },
  ],
  'Political Science': [
    {
      chapter: 'Constitution and Federalism',
      questions: [
        q(
          'A federal system shares power between',
          ['one city and one village', 'a centre and states', 'two courts only', 'the army and police'],
          1,
          'In a federation, the central government and the states each hold power.',
        ),
        q(
          'Which list in the Indian Constitution covers subjects such as defence?',
          ['State list', 'Union list', 'Concurrent list', 'Local list'],
          1,
          'Defence and foreign affairs are on the Union list, for the centre alone.',
        ),
        q(
          'The Indian Constitution came into force on',
          ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1950'],
          2,
          'The Constitution began on 26 January 1950, which is Republic Day.',
        ),
        q(
          'Fundamental rights are mainly found in',
          ['Part III', 'Part I', 'Part VII', 'Part IX'],
          0,
          'Part III of the Constitution lists the fundamental rights.',
        ),
      ],
    },
    {
      chapter: 'Elections and Democracy',
      questions: [
        q(
          'What is the minimum voting age in India?',
          ['16 years', '18 years', '21 years', '25 years'],
          1,
          'Citizens can vote from the age of 18.',
        ),
        q(
          'Who conducts general elections in India?',
          ['The Supreme Court', 'Election Commission', 'Parliament', 'The President alone'],
          1,
          'The Election Commission runs and supervises elections.',
        ),
        q(
          'A secret ballot protects',
          ['the winner', 'the voter’s choice', 'the media', 'the candidate'],
          1,
          'No one can see the vote, so voters are free from pressure.',
        ),
        q(
          'A government where people choose their leaders is a',
          ['monarchy', 'democracy', 'theocracy', 'dictatorship'],
          1,
          'In a democracy the people elect their rulers.',
        ),
      ],
    },
  ],
  Geography: [
    {
      chapter: 'Maps and Map Reading',
      questions: [
        q(
          'What does a map scale show?',
          ['The age of the map', 'The ratio of distance on the map to real distance', 'The weather', 'The population'],
          1,
          'The scale links a length on the map to the true distance on the ground.',
        ),
        q(
          'Lines on a map that join places of equal height are',
          ['isobars', 'contours', 'latitudes', 'tropics'],
          1,
          'Contour lines join points of the same elevation.',
        ),
        q(
          'The direction shown at the top of a standard map is',
          ['south', 'east', 'north', 'west'],
          2,
          'Most maps put north at the top.',
        ),
        q(
          'A small scale map usually shows',
          ['a small area in detail', 'a large area with less detail', 'only roads', 'only rivers'],
          1,
          'A small scale shows a large area, so detail is reduced.',
        ),
      ],
    },
    {
      chapter: 'Climate and Weather',
      questions: [
        q(
          'The instrument that measures rainfall is a',
          ['barometer', 'rain gauge', 'thermometer', 'anemometer'],
          1,
          'A rain gauge collects and measures the depth of rain.',
        ),
        q(
          'Which gas is the main cause of the greenhouse effect?',
          ['Nitrogen', 'Carbon dioxide', 'Oxygen', 'Argon'],
          1,
          'Carbon dioxide traps heat in the atmosphere.',
        ),
        q(
          'The monsoon in India brings',
          ['cold dry winds', 'seasonal rain', 'snow all year', 'no wind'],
          1,
          'The monsoon is a seasonal wind that brings heavy rain.',
        ),
        q(
          'Temperature falls as height above sea level',
          ['increases', 'decreases', 'stays equal', 'stops'],
          0,
          'Air cools with height at about 6.5 degrees per kilometre.',
        ),
      ],
    },
  ],
}

/** Chapters that come with the built-in bank for a subject, if any. */
export function bankChapters(subjectName) {
  const entry = QUIZ_BANK[String(subjectName || '').trim()]
  return entry ? entry.map((item) => item.chapter) : []
}

/** Built-in questions for one subject and chapter. The chapter match ignores case. */
export function bankQuestions(subjectName, chapter) {
  const entry = QUIZ_BANK[String(subjectName || '').trim()]
  if (!entry) return []
  const wanted = String(chapter || '').trim().toLowerCase()
  const found = entry.find((item) => item.chapter.toLowerCase() === wanted)
  if (!found) return []
  return found.questions.map((item) => ({ ...item, source: 'bank' }))
}
