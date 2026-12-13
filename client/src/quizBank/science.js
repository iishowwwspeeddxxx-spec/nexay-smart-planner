import { q } from './questions.js'

// Class 11 and 12 Science chapters.
export default {
  'Units and Measurements': [
    q('The SI base unit of length is the', ['metre', 'centimetre', 'kilometre', 'inch'], 0, 'The metre is an SI base unit.'),
    q('The fundamental quantities in SI do not include', ['mass', 'time', 'force', 'length'], 2, 'Force is a derived quantity, not a base one.'),
  ],
  'Motion in a Straight Line': [
    q('The area under a velocity–time graph gives', ['acceleration', 'displacement', 'force', 'mass'], 1, 'Velocity times time gives displacement.'),
    q('A body moving with constant velocity has acceleration', ['zero', 'constant', 'increasing', 'negative'], 0, 'Velocity does not change, so acceleration is zero.'),
  ],
  'Laws of Motion': [
    q('The rate of change of momentum equals', ['mass', 'force', 'energy', 'work'], 1, 'Newton’s second law states F = dp/dt.'),
    q('The product of mass and velocity is', ['work', 'momentum', 'impulse', 'power'], 1, 'Momentum p = m × v.'),
  ],
  'Work Energy and Power': [
    q('Work is zero when the force and displacement are', ['parallel', 'perpendicular', 'equal', 'opposite'], 1, 'At 90° the cosine term is zero.'),
    q('The unit of power is the', ['joule', 'newton', 'watt', 'pascal'], 2, 'One watt is one joule per second.'),
  ],
  'System of Particles and Rotational Motion': [
    q('The turning effect of a force is called', ['torque', 'impulse', 'momentum', 'stress'], 0, 'Torque is force times the perpendicular distance.'),
    q('Moment of inertia depends on mass and', ['colour', 'shape and axis of rotation', 'temperature', 'speed'], 1, 'The distribution of mass about the axis matters.'),
  ],
  Gravitation: [
    q('Gravity obeys the inverse square law of', ['mass', 'distance', 'time', 'force'], 1, 'The force falls as one over distance squared.'),
    q('The escape velocity from Earth is about', ['1.1 km/s', '11.2 km/s', '112 km/s', '2.4 km/s'], 1, 'It is about 11.2 kilometres per second.'),
  ],
  Thermodynamics: [
    q('The first law of thermodynamics is a statement of', ['conservation of energy', 'entropy', 'gravity', 'motion'], 0, 'Heat and work change the internal energy.'),
    q('The second law of thermodynamics introduces the idea of', ['entropy', 'momentum', 'force', 'charge'], 0, 'Entropy always increases in a real process.'),
  ],
  Oscillations: [
    q('The time taken for one full oscillation is the', ['amplitude', 'frequency', 'period', 'phase'], 2, 'The period T is one complete cycle.'),
    q('Frequency is measured in', ['metres', 'hertz', 'seconds', 'newtons'], 1, 'One hertz is one cycle per second.'),
  ],
  Waves: [
    q('The distance between two successive crests is the', ['amplitude', 'wavelength', 'frequency', 'speed'], 1, 'Wavelength is one full wave length.'),
    q('Sound cannot travel through', ['air', 'water', 'steel', 'a vacuum'], 3, 'Sound needs a medium to travel.'),
  ],
  'Current Electricity': [
    q('The resistance of a wire rises when its length', ['increases', 'decreases', 'stays equal', 'is cut in half'], 0, 'Resistance is proportional to length.'),
    q('The unit of resistance is the', ['ampere', 'volt', 'ohm', 'watt'], 2, 'Resistance is measured in ohms.'),
  ],
  'Some Basic Concepts of Chemistry': [
    q('The number of atoms in one mole of a substance is', ['6.022 × 10²³', '6.022 × 10²²', '1 × 10²³', '3.011 × 10²³'], 0, 'This is Avogadro’s constant.'),
    q('The empirical formula shows the', ['actual number of atoms', 'simplest whole number ratio', 'molar mass', 'density'], 1, 'The empirical formula gives the simplest ratio.'),
  ],
  'Structure of Atom': [
    q('The maximum number of electrons in a shell is given by', ['2n²', 'n²', '2n', 'n + 1'], 0, 'The shell capacity follows 2n².'),
    q('Isotopes of an element have the same number of', ['neutrons', 'protons', 'nucleons', 'atoms'], 1, 'Isotopes differ in neutrons, not protons.'),
  ],
  'Chemical Bonding and Molecular Structure': [
    q('An ionic bond forms when electrons are', ['shared equally', 'transferred', 'removed from both atoms', 'added to both atoms'], 1, 'One atom loses electrons and another gains them.'),
    q('The shape of a methane molecule is', ['linear', 'trigonal planar', 'tetrahedral', 'pyramidal'], 2, 'Four bonds around carbon give a tetrahedron.'),
  ],
  Equilibrium: [
    q('A catalyst changes the rate of a reaction but not the', ['temperature', 'position of equilibrium', 'pressure', 'colour'], 1, 'A catalyst speeds both directions equally.'),
    q('The pH of a neutral solution at 25°C is', ['0', '7', '14', '1'], 1, 'Pure water has pH 7 at 25°C.'),
  ],
  'Redox Reactions': [
    q('Oxidation is the loss of', ['electrons', 'protons', 'neutrons', 'mass'], 0, 'LEO: loss of electrons is oxidation.'),
    q('In a redox reaction the oxidising agent is', ['oxidised', 'reduced', 'unchanged', 'a catalyst'], 1, 'It takes electrons, so it is reduced.'),
  ],
  'Organic Chemistry: Basic Principles': [
    q('The functional group −OH belongs to', ['aldehydes', 'alcohols', 'ketones', 'acids'], 1, 'The hydroxyl group makes an alcohol.'),
    q('Carbon forms four covalent bonds because its valency is', ['2', '3', '4', '6'], 2, 'Carbon has four valence electrons.'),
  ],
  Hydrocarbons: [
    q('The simplest alkane is', ['ethene', 'methane', 'benzene', 'ethyne'], 1, 'Methane has one carbon atom.'),
    q('A hydrocarbon with a carbon–carbon double bond is an', ['alkane', 'alkene', 'alkyne', 'alcohol'], 1, 'Alkenes have a double bond.'),
  ],
  'The p-Block Elements': [
    q('The element with atomic number 7 is', ['nitrogen', 'oxygen', 'carbon', 'fluorine'], 0, 'Nitrogen has seven protons.'),
    q('The most reactive halogen is', ['chlorine', 'bromine', 'iodine', 'fluorine'], 3, 'Reactivity falls down the halogen group.'),
  ],
  Sets: [
    q('The set with no elements is the', ['universal set', 'empty set', 'power set', 'subset'], 1, 'The empty set has no members.'),
    q('The number of subsets of a set with n elements is', ['n', '2n', '2ⁿ', 'n²'], 2, 'Each element is either in or out of a subset.'),
  ],
  'Relations and Functions': [
    q('A relation from A to B is a subset of', ['A', 'B', 'A × B', 'A ∪ B'], 2, 'It is a set of ordered pairs from the product.'),
    q('A function assigns to each element of the domain', ['two values', 'exactly one value', 'no value', 'any value'], 1, 'A function gives one output per input.'),
  ],
  'Trigonometric Functions': [
    q('The value of sin 30° is', ['1', '1/2', '√3/2', '0'], 1, 'sin 30° equals one half.'),
    q('The value of cos 0° is', ['0', '1/2', '1', '−1'], 2, 'cos 0° equals one.'),
  ],
  'Complex Numbers and Quadratic Equations': [
    q('The value of i² is', ['1', '−1', 'i', '0'], 1, 'i is the square root of minus one.'),
    q('The discriminant of ax² + bx + c = 0 is', ['b² − 4ac', 'b² + 4ac', '2a', '−b/2a'], 0, 'The discriminant decides the nature of the roots.'),
  ],
  'Permutations and Combinations': [
    q('The number of ways to arrange n different objects is', ['n', 'n²', 'n!', '2n'], 2, 'Each order is a permutation, giving n! ways.'),
    q('The number of ways to choose r objects from n is', ['nPr', 'nCr', 'n!', 'r!'], 1, 'Order does not matter in a combination.'),
  ],
  'Binomial Theorem': [
    q('The number of terms in the expansion of (a + b)ⁿ is', ['n', 'n + 1', '2n', 'n²'], 1, 'The powers run from 0 to n.'),
    q('The coefficients of the binomial expansion are', ['prime numbers', 'binomial coefficients', 'powers of two', 'squares'], 1, 'They are nCr values, called binomial coefficients.'),
  ],
  'Sequences and Series': [
    q('In an arithmetic progression the difference between terms is', ['constant', 'doubling', 'zero', 'random'], 0, 'A common difference separates the terms.'),
    q('The sum of the first n natural numbers is', ['n(n+1)/2', 'n²', 'n(n−1)/2', '2n'], 0, 'This is the standard arithmetic series sum.'),
  ],
  'Straight Lines': [
    q('The slope of a horizontal line is', ['0', '1', 'infinite', '−1'], 0, 'It does not rise, so the slope is zero.'),
    q('Two lines are parallel when their slopes are', ['equal', 'negative reciprocals', 'zero', 'one'], 0, 'Parallel lines have the same slope.'),
  ],
  'The Living World': [
    q('The basic unit of classification is the', ['genus', 'species', 'family', 'order'], 1, 'A species is the smallest basic unit.'),
    q('Taxonomy deals with', ['cell division', 'naming and classifying organisms', 'photosynthesis', 'blood flow'], 1, 'Taxonomy names and groups living things.'),
  ],
  'Biological Classification': [
    q('The five kingdom system was proposed by', ['Linnaeus', 'Whittaker', 'Darwin', 'Mendel'], 1, 'R. H. Whittaker gave the five kingdom system.'),
    q('Bacteria belong to the kingdom', ['Monera', 'Protista', 'Fungi', 'Plantae'], 0, 'Monera holds the prokaryotes.'),
  ],
  'Plant Kingdom': [
    q('Plants that bear seeds inside fruits are', ['gymnosperms', 'angiosperms', 'bryophytes', 'pteridophytes'], 1, 'Angiosperms are flowering plants.'),
    q('The plant group without vascular tissue is', ['bryophytes', 'pteridophytes', 'gymnosperms', 'angiosperms'], 0, 'Bryophytes are non-vascular plants.'),
  ],
  'Animal Kingdom': [
    q('Animals with a backbone are called', ['invertebrates', 'vertebrates', 'arthropods', 'molluscs'], 1, 'Vertebrates have a vertebral column.'),
    q('The largest phylum of animals is', ['Mollusca', 'Arthropoda', 'Chordata', 'Annelida'], 1, 'Arthropoda has the most species.'),
  ],
  'Morphology of Flowering Plants': [
    q('The part of the flower that produces pollen is the', ['ovary', 'stamen', 'petal', 'sepal'], 1, 'The stamen holds the pollen sacs.'),
    q('The root that stores food and becomes swollen is a', ['tap root', 'fibrous root', 'modified root', 'stem'], 2, 'Carrot and radish are modified tap roots.'),
  ],
  'Cell: The Unit of Life': [
    q('The cell organelle that makes ATP is the', ['ribosome', 'mitochondrion', 'nucleus', 'Golgi body'], 1, 'Mitochondria are the power houses of the cell.'),
    q('Prokaryotic cells lack a', ['cell membrane', 'true nucleus', 'ribosome', 'cytoplasm'], 1, 'Prokaryotes have no membrane bound nucleus.'),
  ],
  Biomolecules: [
    q('The building blocks of proteins are', ['fatty acids', 'amino acids', 'sugars', 'nucleotides'], 1, 'Amino acids join to form proteins.'),
    q('Enzymes are mainly', ['lipids', 'carbohydrates', 'proteins', 'minerals'], 2, 'Almost all enzymes are proteins.'),
  ],
  'Human Physiology': [
    q('The heart pumps blood to the lungs through the', ['aorta', 'pulmonary artery', 'vena cava', 'coronary vein'], 1, 'The pulmonary artery carries blood to the lungs.'),
    q('The exchange of gases in the lungs happens in the', ['bronchi', 'alveoli', 'trachea', 'larynx'], 1, 'Alveoli are the tiny air sacs for gas exchange.'),
  ],
  'Genetics and Evolution': [
    q('The unit of heredity is the', ['cell', 'gene', 'protein', 'organ'], 1, 'A gene carries the trait from parent to child.'),
    q('The scientist who gave the laws of inheritance is', ['Darwin', 'Mendel', 'Pasteur', 'Lamarck'], 1, 'Gregor Mendel gave the laws of inheritance.'),
  ],
  'Python Programming Fundamentals': [
    q('Which function prints text in Python?', ['echo()', 'print()', 'show()', 'write()'], 1, 'print() shows output on the screen.'),
    q('A value that cannot change after creation is', ['a list', 'a tuple', 'a dictionary', 'a set'], 1, 'A tuple is immutable.'),
  ],
  'Data Structures in Python': [
    q('The data structure that follows last in, first out is the', ['queue', 'stack', 'list', 'graph'], 1, 'A stack removes the newest item first.'),
    q('A dictionary stores data as', ['index and value', 'key and value', 'two lists', 'a single number'], 1, 'Each key maps to one value.'),
  ],
  'Database Concepts and SQL': [
    q('The SQL command to fetch rows is', ['GET', 'SELECT', 'FETCH', 'SHOW'], 1, 'SELECT reads rows from a table.'),
    q('The key that uniquely identifies each row is the', ['foreign key', 'primary key', 'index', 'column'], 1, 'A primary key is unique for every row.'),
  ],
  'Computer Networks': [
    q('The device that connects networks is a', ['router', 'printer', 'monitor', 'keyboard'], 0, 'A router forwards data between networks.'),
    q('The full form of LAN is', ['Long Area Network', 'Local Area Network', 'Large Access Node', 'Linked Array Network'], 1, 'LAN means Local Area Network.'),
  ],
  'Boolean Logic and Digital Systems': [
    q('The output of an AND gate is 1 only when', ['both inputs are 1', 'both inputs are 0', 'one input is 1', 'inputs differ'], 0, 'AND needs both inputs high.'),
    q('The binary number 101 equals the decimal number', ['3', '4', '5', '6'], 2, 'Four plus one equals five.'),
  ],
}
