import { Lesson } from '@/lib/types';

export const lessons: Record<string, Lesson[]> = {
  'ib-chem-1': [
    {
      id: 'lesson-ib-chem-1-1',
      topicId: 'ib-chem-1',
      subtopicId: 'ib-chem-1-1',
      title: 'The Mole Concept',
      difficulty: 'standard',
      estimatedMinutes: 45,
      content: `The mole is the fundamental counting unit in chemistry, linking the microscopic world of atoms to the macroscopic world we can measure.\n\n**Avogadro's Number**\nOne mole of any substance contains exactly 6.022 × 10²³ particles (atoms, molecules, ions, etc.). This number is called Avogadro's constant (Nₐ).\n\n**Molar Mass**\nThe molar mass (M) is the mass of one mole of a substance, measured in g/mol. It equals the relative atomic/molecular mass in grams.\n\nExamples:\n• M(H₂O) = 2(1.01) + 16.00 = 18.02 g/mol\n• M(NaCl) = 22.99 + 35.45 = 58.44 g/mol\n• M(C₆H₁₂O₆) = 6(12.01) + 12(1.01) + 6(16.00) = 180.18 g/mol\n\n**Key Formula**\nn = m/M\nwhere n = number of moles, m = mass (g), M = molar mass (g/mol)\n\n**Number of Particles**\nN = n × Nₐ\nwhere N = number of particles, n = moles, Nₐ = 6.022 × 10²³`,
      visualExplanations: ['Mole concept diagram showing the relationship between mass, moles, and particles', 'Avogadro\'s number visualization with different substances'],
      workedExamples: [
        { problem: 'Calculate the number of moles in 36.04 g of water.', steps: ['Identify: m = 36.04 g, M(H₂O) = 18.02 g/mol', 'Apply formula: n = m/M', 'n = 36.04/18.02 = 2.00 mol'], answer: '2.00 moles of water' },
        { problem: 'How many molecules are in 0.5 mol of CO₂?', steps: ['Identify: n = 0.5 mol', 'Apply: N = n × Nₐ', 'N = 0.5 × 6.022 × 10²³ = 3.011 × 10²³ molecules'], answer: '3.011 × 10²³ molecules' },
      ],
      keyPoints: ['1 mole = 6.022 × 10²³ particles', 'Molar mass numerically equals relative atomic/molecular mass', 'n = m/M is the fundamental mole calculation', 'Always check units in your calculations'],
    },
    {
      id: 'lesson-ib-chem-1-2',
      topicId: 'ib-chem-1',
      subtopicId: 'ib-chem-1-2',
      title: 'Chemical Formulas',
      difficulty: 'standard',
      estimatedMinutes: 40,
      content: `Chemical formulas represent the composition of compounds. There are two main types you need to know.\n\n**Empirical Formula**\nThe simplest whole number ratio of atoms in a compound.\nExample: Glucose (C₆H₁₂O₆) has empirical formula CH₂O (ratio 1:2:1)\n\n**Molecular Formula**\nThe actual number of atoms of each element in one molecule.\nMolecular formula = n × Empirical formula\n\n**Finding Empirical Formula from Percentage Composition:**\n1. Assume 100 g sample (percentages become grams)\n2. Convert each mass to moles\n3. Divide all by the smallest number of moles\n4. Round to nearest whole numbers\n\n**Percentage Composition**\n% by mass = (mass of element in one mole of compound / molar mass of compound) × 100`,
      visualExplanations: ['Flowchart for determining empirical formula', 'Comparison of empirical and molecular formulas'],
      workedExamples: [
        { problem: 'A compound contains 40.0% C, 6.7% H, and 53.3% O by mass. Find its empirical formula.', steps: ['Assume 100 g: 40.0 g C, 6.7 g H, 53.3 g O', 'Convert to moles: C = 40.0/12.01 = 3.33, H = 6.7/1.01 = 6.63, O = 53.3/16.00 = 3.33', 'Divide by smallest (3.33): C = 1, H = 2, O = 1'], answer: 'Empirical formula: CH₂O' },
      ],
      keyPoints: ['Empirical formula = simplest ratio', 'Molecular formula = actual numbers', 'Use percentage composition to find empirical formula', 'Molecular formula is always a whole number multiple of empirical formula'],
    },
  ],
  'ib-chem-2': [
    {
      id: 'lesson-ib-chem-2-1',
      topicId: 'ib-chem-2',
      subtopicId: 'ib-chem-2-1',
      title: 'The Nuclear Atom',
      difficulty: 'beginner',
      estimatedMinutes: 35,
      content: `All matter is made up of atoms, which consist of three subatomic particles.\n\n**Subatomic Particles**\n| Particle | Symbol | Charge | Mass (amu) | Location |\n|----------|--------|--------|------------|----------|\n| Proton | p | +1 | 1 | Nucleus |\n| Neutron | n | 0 | 1 | Nucleus |\n| Electron | e⁻ | -1 | ~0 (1/1836) | Electron shells |\n\n**Atomic Number (Z)**\nThe number of protons in the nucleus. This defines the element.\n\n**Mass Number (A)**\nThe total number of protons and neutrons in the nucleus.\nA = Z + number of neutrons\n\n**Isotopes**\nAtoms of the same element with the same number of protons but different numbers of neutrons.\nExample: Carbon-12 (⁶₁₂C) and Carbon-14 (⁶₁₄C) are isotopes of carbon.`,
      visualExplanations: ['Atomic structure diagram showing protons, neutrons, and electrons', 'Isotope comparison chart'],
      workedExamples: [
        { problem: 'An atom has 11 protons, 12 neutrons, and 11 electrons. Identify the element and give its notation.', steps: ['Atomic number Z = 11 protons → Sodium (Na)', 'Mass number A = 11 + 12 = 23', 'Notation: ²³₁₁Na'], answer: '²³₁₁Na (Sodium-23)' },
      ],
      keyPoints: ['Protons define the element', 'Isotopes have same protons, different neutrons', 'A = Z + N', 'Atoms are electrically neutral: protons = electrons'],
    },
  ],
  'ib-bio-1': [
    {
      id: 'lesson-ib-bio-1-1',
      topicId: 'ib-bio-1',
      subtopicId: 'ib-bio-1-1',
      title: 'Cell Theory',
      difficulty: 'beginner',
      estimatedMinutes: 30,
      content: `Cell theory is one of the fundamental principles of biology.\n\n**The Three Principles of Cell Theory:**\n1. All living organisms are composed of one or more cells\n2. The cell is the smallest unit of life\n3. All cells come from pre-existing cells\n\n**Evidence for Cell Theory:**\n• Robert Hooke (1665) — first observed cells in cork\n• Anton van Leeuwenhoek — observed living microorganisms\n• Modern microscopy confirms all organisms have cells\n\n**Exceptions/Limitations:**\n• Striated muscle fibers are multinucleated\n• Fungi can have continuous cytoplasm (coenocytic)\n• Some organisms are acellular (viruses, though debated)\n\n**Cell Size:**\nMost cells are 1-100 μm in diameter.\n• Bacteria: 1-10 μm\n• Animal cells: 10-30 μm\n• Plant cells: 10-100 μm`,
      visualExplanations: ['Timeline of cell theory development', 'Size comparison of different cell types'],
      workedExamples: [
        { problem: 'Calculate the magnification of a cell image that is 5 cm on the micrograph, when the actual cell is 50 μm.', steps: ['Convert to same units: 5 cm = 50,000 μm', 'Magnification = Image size / Actual size', 'M = 50,000 / 50 = ×1000'], answer: 'Magnification = ×1000' },
      ],
      keyPoints: ['Three principles of cell theory', 'Cells are the basic unit of life', 'All cells come from pre-existing cells', 'Magnification = Image size / Actual size'],
    },
  ],
  'ib-math-1': [
    {
      id: 'lesson-ib-math-1-1',
      topicId: 'ib-math-1',
      subtopicId: 'ib-math-1-1',
      title: 'Sequences & Series',
      difficulty: 'standard',
      estimatedMinutes: 50,
      content: `Sequences are ordered lists of numbers that follow a pattern.\n\n**Arithmetic Sequences**\nEach term differs from the previous by a constant (common difference, d).\n• General term: uₙ = u₁ + (n-1)d\n• Sum of n terms: Sₙ = n/2(2u₁ + (n-1)d) = n/2(u₁ + uₙ)\n\nExample: 3, 7, 11, 15, ... (d = 4)\nu₁ = 3, d = 4\nu₁₀ = 3 + 9(4) = 39\n\n**Geometric Sequences**\nEach term is multiplied by a constant (common ratio, r).\n• General term: uₙ = u₁ × r^(n-1)\n• Sum of n terms: Sₙ = u₁(rⁿ - 1)/(r - 1) for r ≠ 1\n• Sum to infinity (|r| < 1): S∞ = u₁/(1 - r)\n\nExample: 2, 6, 18, 54, ... (r = 3)\nu₁ = 2, r = 3\nu₅ = 2 × 3⁴ = 162`,
      visualExplanations: ['Arithmetic vs geometric sequence comparison', 'Visual sum of arithmetic series'],
      workedExamples: [
        { problem: 'Find the sum of the first 20 terms of the arithmetic sequence 5, 8, 11, 14, ...', steps: ['u₁ = 5, d = 3, n = 20', 'S₂₀ = 20/2 × (2(5) + 19(3))', 'S₂₀ = 10 × (10 + 57)', 'S₂₀ = 10 × 67 = 670'], answer: 'S₂₀ = 670' },
        { problem: 'A geometric series has u₁ = 8 and r = 0.5. Find the sum to infinity.', steps: ['Check |r| < 1: |0.5| < 1 ✓', 'S∞ = u₁/(1-r) = 8/(1-0.5)', 'S∞ = 8/0.5 = 16'], answer: 'S∞ = 16' },
      ],
      keyPoints: ['Arithmetic: constant difference (d)', 'Geometric: constant ratio (r)', 'Sum to infinity only exists when |r| < 1', 'Always identify whether sequence is arithmetic or geometric first'],
    },
  ],
};

export const getLessonsForTopic = (topicId: string): Lesson[] => {
  return lessons[topicId] || [];
};
