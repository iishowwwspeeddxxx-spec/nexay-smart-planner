import { q } from './questions.js'

// Class 9 and 10 chapters, keyed by chapter name.
export default {
  'Number Systems': [
    q('The number √2 is', ['a rational number', 'an irrational number', 'an integer', 'a whole number'], 1, 'It cannot be written as a fraction of two integers.'),
    q('Every rational number has a terminating or', ['repeating decimal', 'never ending random decimal', 'zero decimal', 'negative decimal'], 0, 'A rational number in decimal form either stops or repeats.'),
  ],
  Polynomials: [
    q('The degree of the polynomial 4x³ − 2x + 7 is', ['1', '2', '3', '7'], 2, 'The highest power of x is 3.'),
    q('The remainder theorem says the remainder of p(x) ÷ (x − a) is', ['p(a)', 'p(−a)', 'a', 'zero always'], 0, 'Substitute x = a into the polynomial.'),
  ],
  'Coordinate Geometry': [
    q('The distance of the point (3, 4) from the origin is', ['4', '5', '7', '12'], 1, '√(3² + 4²) = 5.'),
    q('A point on the y-axis has its x-coordinate equal to', ['0', '1', '−1', 'its y-coordinate'], 0, 'On the y-axis x is always zero.'),
  ],
  'Linear Equations in Two Variables': [
    q('The equation 2x + 3y = 6 meets the x-axis at', ['(3, 0)', '(0, 2)', '(6, 0)', '(0, 6)'], 0, 'Put y = 0, then x = 3.'),
    q('A linear equation in two variables has', ['one solution', 'two solutions', 'infinitely many solutions', 'no solution'], 2, 'Each point on the line is a solution.'),
  ],
  Triangles: [
    q('The sum of the angles of a triangle is', ['90°', '180°', '270°', '360°'], 1, 'This is the angle sum property.'),
    q('Two triangles are congruent if two sides and the included angle are equal. This rule is', ['SSS', 'SAS', 'AAA', 'SSA'], 1, 'The included angle lies between the two sides, so it is SAS.'),
  ],
  Quadrilaterals: [
    q('The sum of the interior angles of a quadrilateral is', ['180°', '270°', '360°', '540°'], 2, 'Two triangles make a quadrilateral.'),
    q('A quadrilateral with diagonals that bisect each other is a', ['trapezium', 'kite', 'parallelogram', 'triangle'], 2, 'This is a property of every parallelogram.'),
  ],
  Circles: [
    q('The angle in a semicircle is', ['45°', '60°', '90°', '180°'], 2, 'A diameter subtends a right angle at the circle.'),
    q('Equal chords of a circle are', ['always parallel', 'equidistant from the centre', 'perpendicular', 'diameters'], 1, 'Equal chords lie at the same distance from the centre.'),
  ],
  'Heron’s Formula': [
    q('Heron’s formula gives the', ['perimeter of a triangle', 'area of a triangle', 'height of a triangle', 'radius of a circle'], 1, 'It uses the three sides to find the area.'),
    q('In Heron’s formula s stands for the', ['side', 'semi-perimeter', 'sum of angles', 'slant height'], 1, 's = (a + b + c) ÷ 2.'),
  ],
  'Statistics and Probability': [
    q('The most frequent value in a data set is the', ['mean', 'median', 'mode', 'range'], 2, 'The mode is the value that occurs most often.'),
    q('The probability of an impossible event is', ['0', '0.5', '1', '−1'], 0, 'A sure event has probability 1, so an impossible one has 0.'),
  ],
  'Matter in Our Surroundings': [
    q('The change of a liquid into vapour at any temperature is', ['melting', 'evaporation', 'sublimation', 'condensation'], 1, 'Evaporation happens below the boiling point too.'),
    q('Particles of a gas move', ['in fixed places', 'very slowly', 'at random and fast', 'only downwards'], 2, 'Gas particles have high kinetic energy and no fixed position.'),
  ],
  'Is Matter Around Us Pure': [
    q('A mixture that has the same composition throughout is', ['heterogeneous', 'homogeneous', 'an element', 'a compound'], 1, 'A homogeneous mixture has one visible phase.'),
    q('Which method separates a solid dissolved in a liquid?', ['filtration', 'evaporation', 'winnowing', 'sieving'], 1, 'Evaporation removes the liquid and leaves the solid behind.'),
  ],
  'Atoms and Molecules': [
    q('The law of conservation of mass states that mass is', ['created in a reaction', 'destroyed in a reaction', 'neither created nor destroyed', 'always doubled'], 2, 'Mass stays the same in a chemical reaction.'),
    q('One mole of a substance contains', ['6.022 × 10²³ particles', '1000 particles', '12 particles', '6 particles'], 0, 'This is Avogadro’s number.'),
  ],
  'Structure of the Atom': [
    q('The number of protons in an atom is its', ['mass number', 'atomic number', 'valency', 'atomic mass'], 1, 'The atomic number equals the proton count.'),
    q('The charge on an electron is', ['positive', 'negative', 'neutral', 'double the proton charge'], 1, 'Electrons carry a negative charge.'),
  ],
  'The Fundamental Unit of Life': [
    q('The structure that controls the activities of a cell is the', ['nucleus', 'vacuole', 'cell wall', 'cytoplasm'], 0, 'The nucleus holds the genetic material.'),
    q('Plant cells have a rigid outer layer called the', ['membrane', 'cell wall', 'capsule', 'nucleolus'], 1, 'The cell wall gives the plant cell its shape.'),
  ],
  Tissues: [
    q('The tissue that carries water in a plant is', ['phloem', 'xylem', 'parenchyma', 'epidermis'], 1, 'Xylem moves water and minerals upward.'),
    q('The tissue that joins one part of the body to another is', ['epithelial', 'muscle', 'connective', 'nervous'], 2, 'Connective tissue joins and supports body parts.'),
  ],
  Motion: [
    q('Speed with direction is called', ['distance', 'velocity', 'acceleration', 'displacement'], 1, 'Velocity is a vector quantity.'),
    q('The unit of acceleration in SI is', ['m', 'm/s', 'm/s²', 'N'], 2, 'Acceleration is change in velocity per second.'),
  ],
  'Force and Laws of Motion': [
    q('Newton’s first law is also called the law of', ['inertia', 'gravity', 'action', 'power'], 0, 'A body keeps its state of rest or motion unless forced.'),
    q('Force is the product of mass and', ['velocity', 'time', 'acceleration', 'distance'], 2, 'F = m × a.'),
  ],
  Gravitation: [
    q('The force of gravity between two objects depends on their masses and', ['colour', 'distance', 'temperature', 'shape'], 1, 'Gravity follows an inverse square law of distance.'),
    q('Acceleration due to gravity on Earth is about', ['1 m/s²', '9.8 m/s²', '98 m/s²', '0 m/s²'], 1, 'A free falling body speeds up by about 9.8 m/s each second.'),
  ],
  Electricity: [
    q('The unit of electric current is the', ['volt', 'watt', 'ampere', 'ohm'], 2, 'Current is measured in amperes.'),
    q('Ohm’s law states that V equals', ['I ÷ R', 'I × R', 'R ÷ I', 'I + R'], 1, 'Voltage is current times resistance.'),
  ],
  'The French Revolution': [
    q('The French Revolution began in the year', ['1789', '1776', '1857', '1914'], 0, 'The Bastille was stormed in 1789.'),
    q('The French society was divided into', ['two estates', 'three estates', 'four estates', 'five estates'], 1, 'Clergy, nobility and the common people formed the three estates.'),
  ],
  'Nazism and the Rise of Hitler': [
    q('The Nazi party was led by', ['Mussolini', 'Hitler', 'Stalin', 'Franco'], 1, 'Adolf Hitler led the Nazi party.'),
    q('The Second World War ended in the year', ['1939', '1943', '1945', '1948'], 2, 'The war ended in 1945.'),
  ],
  'Socialism in Europe and the Russian Revolution': [
    q('The Russian Revolution of 1917 brought the rise of', ['the Tsar', 'the Bolsheviks', 'the Nazis', 'the monarchy in France'], 1, 'Lenin and the Bolsheviks took power.'),
    q('The leader of the Russian Revolution was', ['Lenin', 'Kerensky', 'Bismarck', 'Cavour'], 0, 'Vladimir Lenin led the Bolsheviks.'),
  ],
  'Resources and Development': [
    q('Resources that can be renewed in a short time are', ['renewable', 'non-renewable', 'exhaustible', 'mineral'], 0, 'Renewable resources can be replaced quickly.'),
    q('The main cause of soil erosion in steep hills is', ['flat land', 'water runoff', 'wind only', 'heavy rain on slopes'], 3, 'Fast water on a slope carries the top soil away.'),
  ],
  'Water Resources': [
    q('The largest source of surface water used in India is', ['lakes', 'rivers', 'canals', 'sea water'], 1, 'Rivers supply most of the surface water.'),
    q('Rainwater harvesting mainly helps to', ['increase pollution', 'store and recharge water', 'raise floods', 'stop rain'], 1, 'It saves rain water and refills the groundwater.'),
  ],
  'Power Sharing': [
    q('Power sharing between the centre and the states is called', ['separation', 'federalism', 'dictatorship', 'coalition'], 1, 'Federalism divides power between levels of government.'),
    q('Belgium solved its language conflict by', ['war', 'power sharing', 'banning all parties', 'one language for all'], 1, 'Belgium gave power to both language groups.'),
  ],
  'Money and Credit': [
    q('The main function of money is to act as a', ['decorative item', 'medium of exchange', 'form of tax', 'sum of goods'], 1, 'Money lets people trade without barter.'),
    q('Banks pay interest to depositors and charge', ['nothing', 'lower interest', 'higher interest on loans', 'only a fee'], 2, 'Banks charge more interest on loans than they pay on deposits.'),
  ],
  'Reading Comprehension': [
    q('The main idea of a passage is usually stated in the', ['last letter', 'topic sentence', 'title of the book', 'punctuation'], 1, 'A topic sentence gives the central point.'),
    q('A word that means the opposite of another word is an', ['antonym', 'synonym', 'acronym', 'adverb'], 0, 'An antonym is the opposite.'),
  ],
  'Grammar and Tenses': [
    q('This sentence is in which tense? “She has written the letter.”', ['present simple', 'present perfect', 'past perfect', 'future'], 1, '“Has written” is the present perfect tense.'),
    q('Choose the correct sentence.', ['I has gone.', 'He have gone.', 'They have gone.', 'She have gone.'], 2, '“They” takes the plural verb “have”.'),
  ],
  'Formal Letter Writing': [
    q('A formal letter should end with', ['Love you', 'Yours sincerely', 'Bye', 'See you'], 1, 'A formal closing is polite and neutral.'),
    q('A formal letter starts with the', ['sender’s address', 'signature', 'postscript', 'photograph'], 0, 'The sender’s address comes first.'),
  ],
  'Prose Literature': [
    q('The person who tells a story is the', ['author', 'narrator', 'editor', 'publisher'], 1, 'The narrator gives the story its voice.'),
    q('A short story usually has a single', ['main theme', 'chapter', 'publisher', 'title page'], 0, 'A short story keeps one central theme.'),
  ],
  'Poetry Analysis': [
    q('A poem of fourteen lines is called a', ['ballad', 'sonnet', 'haiku', 'lyric'], 1, 'A sonnet has fourteen lines.'),
    q('The repetition of sounds at the start of words is', ['rhyme', 'alliteration', 'metaphor', 'pause'], 1, 'Alliteration repeats the first sound.'),
  ],
}
