import { q } from './questions.js'

// Undergraduate chapters.
export default {
  'Data Structures and Algorithms': [
    q('Which structure uses first in, first out?', ['stack', 'queue', 'tree', 'heap'], 1, 'A queue removes the oldest item first.'),
    q('The time taken by a balanced binary search tree search is about', ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], 1, 'The tree halves the search each step.'),
  ],
  'Operating Systems': [
    q('The part of the OS that stays in memory is the', ['shell', 'kernel', 'compiler', 'driver'], 1, 'The kernel runs the core system calls.'),
    q('A deadlock happens when processes', ['finish fast', 'wait for each other forever', 'share memory', 'use a file'], 1, 'Each process waits for a resource the others hold.'),
  ],
  'Database Management Systems': [
    q('SQL stands for Structured Query Language and is used to', ['design pages', 'read and change data', 'draw charts', 'compile code'], 1, 'SQL works with relational data.'),
    q('The normal form that removes partial dependency is', ['1NF', '2NF', '3NF', 'BCNF'], 1, '2NF removes partial dependency.'),
  ],
  'Computer Networks': [
    q('The IP address 127.0.0.1 is the', ['broadcast address', 'loopback address', 'gateway', 'subnet mask'], 1, 'It points back to the local host.'),
    q('The protocol that sends web pages is', ['FTP', 'HTTP', 'SMTP', 'SSH'], 1, 'HTTP transfers web pages.'),
  ],
  'Object-Oriented Programming': [
    q('The idea that data is hidden inside an object is', ['inheritance', 'encapsulation', 'polymorphism', 'recursion'], 1, 'Encapsulation hides data behind methods.'),
    q('A class that takes features from another class uses', ['inheritance', 'a loop', 'a pointer', 'a macro'], 0, 'Inheritance reuses a parent class.'),
  ],
  'Financial Accounting': [
    q('The accounting equation is assets equal liabilities plus', ['cash', 'capital', 'profit', 'stock'], 1, 'Assets equal liabilities plus owner’s equity.'),
    q('A trial balance checks that total debits equal total', ['assets', 'credits', 'expenses', 'sales'], 1, 'Debits must equal credits.'),
  ],
  'Corporate Law': [
    q('The law that governs companies in India is now the Companies Act of', ['1950', '1956', '2013', '2020'], 2, 'The Companies Act 2013 applies now.'),
    q('The board of directors of a company is elected by the', ['workers', 'shareholders', 'government', 'auditors'], 1, 'Shareholders elect the board.'),
  ],
  'Cost and Management Accounting': [
    q('Cost accounting mainly measures', ['profit of a firm', 'cost of producing goods', 'market price', 'tax'], 1, 'Cost accounting finds the cost of output.'),
    q('The cost that changes with output is a', ['fixed cost', 'variable cost', 'sunk cost', 'capital cost'], 1, 'Variable cost moves with output.'),
  ],
  'Organizational Behavior': [
    q('Organizational behavior studies how people', ['build machines', 'act in groups at work', 'pay taxes', 'write code'], 1, 'It studies people inside organisations.'),
    q('The need for food and shelter is a', ['social need', 'physiological need', 'esteem need', 'safety need'], 1, 'Basic body needs come first.'),
  ],
  'Financial Management': [
    q('The main goal of financial management is to increase', ['staff count', 'shareholder value', 'office size', 'tax'], 1, 'Firms aim to raise shareholder value.'),
    q('The cost of capital is the', ['price of shares', 'return needed by investors', 'tax rate', 'bank fee'], 1, 'Investors expect at least this return.'),
  ],
  'Engineering Mathematics': [
    q('The derivative of x² is', ['x', '2x', 'x³', '2'], 1, 'The power rule gives 2x.'),
    q('The integral of 1/x is', ['x', 'ln|x| + C', 'x²/2', 'eˣ'], 1, 'The integral of 1/x is the natural log.'),
  ],
  'Applied Physics': [
    q('The unit of electric charge is the', ['ampere', 'coulomb', 'volt', 'ohm'], 1, 'Charge is measured in coulombs.'),
    q('Light travels fastest in', ['water', 'glass', 'a vacuum', 'diamond'], 2, 'Light has its highest speed in a vacuum.'),
  ],
  'Organic & Analytical Chemistry': [
    q('The technique that separates liquids by boiling point is', ['filtration', 'distillation', 'titration', 'crystallisation'], 1, 'Distillation uses different boiling points.'),
    q('A pH of 7 means the solution is', ['acidic', 'basic', 'neutral', 'a salt'], 2, 'pH 7 is neutral at room temperature.'),
  ],
  'Cell & Molecular Biology': [
    q('DNA replication is called', ['translation', 'semi-conservative', 'transcription', 'mutation'], 1, 'Each new DNA has one old strand and one new.'),
    q('The process of making RNA from DNA is', ['replication', 'transcription', 'translation', 'folding'], 1, 'Transcription copies DNA into RNA.'),
  ],
  'Environmental Science': [
    q('The main greenhouse gas from burning coal is', ['oxygen', 'carbon dioxide', 'nitrogen', 'helium'], 1, 'Coal releases carbon dioxide.'),
    q('The variety of life in a place is its', ['biodiversity', 'biomass', 'ecology', 'habitat'], 0, 'Biodiversity counts the variety of species.'),
  ],
  'Modern World History': [
    q('The First World War began in the year', ['1912', '1914', '1918', '1939'], 1, 'It began in 1914.'),
    q('The Cold War was mainly between the USA and the', ['UK', 'Soviet Union', 'China', 'Germany'], 1, 'The two superpowers were the USA and the USSR.'),
  ],
  'Political Theory': [
    q('The idea of a social contract is linked with', ['Hobbes and Locke', 'Newton', 'Darwin', 'Smith'], 0, 'Hobbes and Locke wrote about the social contract.'),
    q('Liberty in political theory means', ['absence of all law', 'freedom with responsibility', 'rule by one', 'equal income'], 1, 'Liberty is freedom with duties.'),
  ],
  'Macroeconomics Principles': [
    q('Inflation means a rise in the', ['output level', 'general price level', 'employment rate', 'tax rate'], 1, 'Inflation is a general rise in prices.'),
    q('GDP counts the value of goods and services produced', ['in a year', 'in a month', 'abroad only', 'per person'], 0, 'GDP is measured for a year.'),
  ],
  'Sociological Thought': [
    q('The founder of sociology is often named as', ['Karl Marx', 'Auguste Comte', 'Max Weber', 'Durkheim'], 1, 'Comte first used the term sociology.'),
    q('Durkheim studied social facts as', ['personal feelings', 'things that shape behaviour', 'tax records', 'laws'], 1, 'Social facts are patterns that guide people.'),
  ],
  'Academic Writing': [
    q('A citation in academic writing gives', ['the author’s email', 'credit to a source', 'the page count', 'the title only'], 1, 'A citation shows the source of an idea.'),
    q('A thesis statement appears near the', ['start of the essay', 'middle', 'end', 'back cover'], 0, 'It states the main claim early on.'),
  ],
}
