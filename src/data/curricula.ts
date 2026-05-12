import { Subject } from '@/lib/types';

export const ibSubjects: Subject[] = [
  {
    id: 'ib-chemistry-hl',
    name: 'Chemistry HL',
    curriculum: 'IB',
    level: 'HL',
    icon: '⚗️',
    topics: [
      { id: 'ib-chem-1', name: 'Stoichiometric Relationships', order: 1, subtopics: [
        { id: 'ib-chem-1-1', name: 'The Mole Concept', description: 'Avogadro\'s number, molar mass, and mole calculations', difficulty: 'standard' },
        { id: 'ib-chem-1-2', name: 'Chemical Formulas', description: 'Empirical and molecular formulas, percentage composition', difficulty: 'standard' },
        { id: 'ib-chem-1-3', name: 'Chemical Equations', description: 'Balancing equations, stoichiometric calculations', difficulty: 'standard' },
        { id: 'ib-chem-1-4', name: 'Mass & Gaseous Volume Relationships', description: 'Ideal gas equation, limiting reagents, theoretical yield', difficulty: 'advanced' },
      ]},
      { id: 'ib-chem-2', name: 'Atomic Structure', order: 2, subtopics: [
        { id: 'ib-chem-2-1', name: 'The Nuclear Atom', description: 'Protons, neutrons, electrons, isotopes', difficulty: 'beginner' },
        { id: 'ib-chem-2-2', name: 'Electron Configuration', description: 'Energy levels, orbitals, and electron arrangements', difficulty: 'standard' },
        { id: 'ib-chem-2-3', name: 'Atomic Spectra', description: 'Emission and absorption spectra, energy level transitions', difficulty: 'advanced' },
      ]},
      { id: 'ib-chem-3', name: 'Periodicity', order: 3, subtopics: [
        { id: 'ib-chem-3-1', name: 'Periodic Table Trends', description: 'Atomic radius, ionization energy, electronegativity', difficulty: 'standard' },
        { id: 'ib-chem-3-2', name: 'Properties of Period 3 Elements', description: 'Oxides, physical and chemical properties', difficulty: 'advanced' },
        { id: 'ib-chem-3-3', name: 'First Row d-Block Elements', description: 'Variable oxidation states, complex ions, coloured compounds', difficulty: 'advanced' },
      ]},
      { id: 'ib-chem-4', name: 'Chemical Bonding & Structure', order: 4, subtopics: [
        { id: 'ib-chem-4-1', name: 'Ionic Bonding', description: 'Formation, properties of ionic compounds, lattice structures', difficulty: 'standard' },
        { id: 'ib-chem-4-2', name: 'Covalent Bonding', description: 'Lewis structures, VSEPR theory, molecular shapes', difficulty: 'standard' },
        { id: 'ib-chem-4-3', name: 'Intermolecular Forces', description: 'Van der Waals, hydrogen bonding, dipole-dipole', difficulty: 'standard' },
        { id: 'ib-chem-4-4', name: 'Metallic Bonding', description: 'Delocalized electrons, properties of metals', difficulty: 'beginner' },
        { id: 'ib-chem-4-5', name: 'Hybridization', description: 'sp, sp2, sp3 hybridization and molecular geometry', difficulty: 'advanced' },
      ]},
      { id: 'ib-chem-5', name: 'Energetics & Thermochemistry', order: 5, subtopics: [
        { id: 'ib-chem-5-1', name: 'Enthalpy Changes', description: 'Exothermic/endothermic reactions, standard enthalpy changes', difficulty: 'standard' },
        { id: 'ib-chem-5-2', name: 'Hess\'s Law', description: 'Calculating enthalpy changes using Hess\'s law and Born-Haber cycles', difficulty: 'advanced' },
        { id: 'ib-chem-5-3', name: 'Bond Enthalpies', description: 'Using bond enthalpies to calculate reaction enthalpies', difficulty: 'standard' },
        { id: 'ib-chem-5-4', name: 'Entropy & Gibbs Free Energy', description: 'Spontaneity, entropy changes, Gibbs free energy calculations', difficulty: 'advanced' },
      ]},
      { id: 'ib-chem-6', name: 'Chemical Kinetics', order: 6, subtopics: [
        { id: 'ib-chem-6-1', name: 'Rates of Reaction', description: 'Measuring rates, factors affecting rate, collision theory', difficulty: 'standard' },
        { id: 'ib-chem-6-2', name: 'Rate Expressions', description: 'Rate laws, order of reaction, rate constants', difficulty: 'advanced' },
        { id: 'ib-chem-6-3', name: 'Activation Energy', description: 'Arrhenius equation, catalysts, reaction mechanisms', difficulty: 'advanced' },
      ]},
      { id: 'ib-chem-7', name: 'Equilibrium', order: 7, subtopics: [
        { id: 'ib-chem-7-1', name: 'Dynamic Equilibrium', description: 'Characteristics, Le Chatelier\'s principle', difficulty: 'standard' },
        { id: 'ib-chem-7-2', name: 'Equilibrium Constants', description: 'Kc, Kp calculations and applications', difficulty: 'advanced' },
      ]},
      { id: 'ib-chem-8', name: 'Acids & Bases', order: 8, subtopics: [
        { id: 'ib-chem-8-1', name: 'Acid-Base Theories', description: 'Brønsted-Lowry, Lewis acids and bases', difficulty: 'standard' },
        { id: 'ib-chem-8-2', name: 'pH Scale & Calculations', description: 'pH, pOH, Ka, Kb, buffer solutions', difficulty: 'advanced' },
        { id: 'ib-chem-8-3', name: 'Titration Curves', description: 'Strong/weak acid-base titrations, indicators', difficulty: 'advanced' },
      ]},
      { id: 'ib-chem-9', name: 'Redox Processes', order: 9, subtopics: [
        { id: 'ib-chem-9-1', name: 'Oxidation & Reduction', description: 'Oxidation numbers, half-equations, redox reactions', difficulty: 'standard' },
        { id: 'ib-chem-9-2', name: 'Electrochemical Cells', description: 'Voltaic and electrolytic cells, electrode potentials', difficulty: 'advanced' },
      ]},
      { id: 'ib-chem-10', name: 'Organic Chemistry', order: 10, subtopics: [
        { id: 'ib-chem-10-1', name: 'Fundamentals of Organic Chemistry', description: 'Nomenclature, functional groups, isomerism', difficulty: 'standard' },
        { id: 'ib-chem-10-2', name: 'Reaction Mechanisms', description: 'SN1, SN2, electrophilic addition, free radical substitution', difficulty: 'advanced' },
        { id: 'ib-chem-10-3', name: 'Synthetic Routes', description: 'Multi-step synthesis, retrosynthetic analysis', difficulty: 'advanced' },
      ]},
    ]
  },
  {
    id: 'ib-biology-hl',
    name: 'Biology HL',
    curriculum: 'IB',
    level: 'HL',
    icon: '🧬',
    topics: [
      { id: 'ib-bio-1', name: 'Cell Biology', order: 1, subtopics: [
        { id: 'ib-bio-1-1', name: 'Cell Theory', description: 'Cell theory, cell types, and microscopy', difficulty: 'beginner' },
        { id: 'ib-bio-1-2', name: 'Ultrastructure of Cells', description: 'Prokaryotic and eukaryotic cell structures', difficulty: 'standard' },
        { id: 'ib-bio-1-3', name: 'Membrane Structure & Transport', description: 'Fluid mosaic model, active and passive transport', difficulty: 'standard' },
        { id: 'ib-bio-1-4', name: 'Cell Division', description: 'Mitosis, meiosis, and the cell cycle', difficulty: 'standard' },
      ]},
      { id: 'ib-bio-2', name: 'Molecular Biology', order: 2, subtopics: [
        { id: 'ib-bio-2-1', name: 'Molecules to Metabolism', description: 'Carbohydrates, lipids, proteins, nucleic acids', difficulty: 'standard' },
        { id: 'ib-bio-2-2', name: 'Water', description: 'Properties of water and its significance in biology', difficulty: 'beginner' },
        { id: 'ib-bio-2-3', name: 'DNA Structure & Replication', description: 'Double helix, semi-conservative replication', difficulty: 'standard' },
        { id: 'ib-bio-2-4', name: 'Transcription & Translation', description: 'Gene expression, codons, protein synthesis', difficulty: 'advanced' },
        { id: 'ib-bio-2-5', name: 'Enzymes', description: 'Enzyme structure, function, kinetics, and inhibition', difficulty: 'standard' },
      ]},
      { id: 'ib-bio-3', name: 'Genetics', order: 3, subtopics: [
        { id: 'ib-bio-3-1', name: 'Genes & Chromosomes', description: 'Gene structure, alleles, and genome organization', difficulty: 'standard' },
        { id: 'ib-bio-3-2', name: 'Meiosis & Genetic Variation', description: 'Crossing over, independent assortment, linked genes', difficulty: 'advanced' },
        { id: 'ib-bio-3-3', name: 'Inheritance', description: 'Mendelian genetics, pedigree analysis, chi-squared test', difficulty: 'advanced' },
        { id: 'ib-bio-3-4', name: 'Genetic Engineering', description: 'PCR, gel electrophoresis, gene cloning, GMOs', difficulty: 'advanced' },
      ]},
      { id: 'ib-bio-4', name: 'Ecology', order: 4, subtopics: [
        { id: 'ib-bio-4-1', name: 'Species & Communities', description: 'Ecosystems, food chains, energy flow', difficulty: 'beginner' },
        { id: 'ib-bio-4-2', name: 'Carbon & Nitrogen Cycles', description: 'Biogeochemical cycles and their disruption', difficulty: 'standard' },
        { id: 'ib-bio-4-3', name: 'Climate Change', description: 'Greenhouse effect, evidence, and consequences', difficulty: 'standard' },
      ]},
      { id: 'ib-bio-5', name: 'Evolution & Biodiversity', order: 5, subtopics: [
        { id: 'ib-bio-5-1', name: 'Natural Selection', description: 'Darwin\'s theory, evidence for evolution', difficulty: 'standard' },
        { id: 'ib-bio-5-2', name: 'Classification', description: 'Taxonomy, cladistics, and phylogenetics', difficulty: 'standard' },
      ]},
      { id: 'ib-bio-6', name: 'Human Physiology', order: 6, subtopics: [
        { id: 'ib-bio-6-1', name: 'Digestion & Absorption', description: 'GI tract, enzymes, and nutrient absorption', difficulty: 'standard' },
        { id: 'ib-bio-6-2', name: 'The Circulatory System', description: 'Heart structure, blood vessels, blood components', difficulty: 'standard' },
        { id: 'ib-bio-6-3', name: 'Gas Exchange', description: 'Lung structure, ventilation, gas exchange surfaces', difficulty: 'standard' },
        { id: 'ib-bio-6-4', name: 'Neurons & Synapses', description: 'Nerve impulses, synaptic transmission, neurotransmitters', difficulty: 'advanced' },
        { id: 'ib-bio-6-5', name: 'Hormones & Homeostasis', description: 'Endocrine system, blood glucose regulation, thermoregulation', difficulty: 'advanced' },
      ]},
    ]
  },
  {
    id: 'ib-math-ai-hl',
    name: 'Mathematics AI HL',
    curriculum: 'IB',
    level: 'HL',
    icon: '📐',
    topics: [
      { id: 'ib-math-1', name: 'Number & Algebra', order: 1, subtopics: [
        { id: 'ib-math-1-1', name: 'Sequences & Series', description: 'Arithmetic, geometric sequences, sigma notation', difficulty: 'standard' },
        { id: 'ib-math-1-2', name: 'Exponents & Logarithms', description: 'Laws of exponents, logarithmic functions', difficulty: 'standard' },
        { id: 'ib-math-1-3', name: 'Complex Numbers', description: 'Argand diagrams, polar form, De Moivre\'s theorem', difficulty: 'advanced' },
      ]},
      { id: 'ib-math-2', name: 'Functions', order: 2, subtopics: [
        { id: 'ib-math-2-1', name: 'Linear & Quadratic Functions', description: 'Properties, transformations, and applications', difficulty: 'beginner' },
        { id: 'ib-math-2-2', name: 'Polynomial & Rational Functions', description: 'Graphing, asymptotes, and behavior', difficulty: 'standard' },
        { id: 'ib-math-2-3', name: 'Exponential & Log Functions', description: 'Growth/decay models, transformations', difficulty: 'standard' },
      ]},
      { id: 'ib-math-3', name: 'Geometry & Trigonometry', order: 3, subtopics: [
        { id: 'ib-math-3-1', name: 'Coordinate Geometry', description: 'Distance, midpoint, equations of lines', difficulty: 'beginner' },
        { id: 'ib-math-3-2', name: 'Trigonometric Functions', description: 'Unit circle, identities, equations', difficulty: 'standard' },
        { id: 'ib-math-3-3', name: 'Vectors', description: '2D and 3D vectors, dot product, cross product', difficulty: 'advanced' },
      ]},
      { id: 'ib-math-4', name: 'Statistics & Probability', order: 4, subtopics: [
        { id: 'ib-math-4-1', name: 'Descriptive Statistics', description: 'Measures of central tendency and dispersion', difficulty: 'beginner' },
        { id: 'ib-math-4-2', name: 'Probability', description: 'Conditional probability, Bayes\' theorem', difficulty: 'standard' },
        { id: 'ib-math-4-3', name: 'Distributions', description: 'Normal, binomial, Poisson distributions', difficulty: 'advanced' },
        { id: 'ib-math-4-4', name: 'Hypothesis Testing', description: 'Chi-squared, t-tests, p-values', difficulty: 'advanced' },
      ]},
      { id: 'ib-math-5', name: 'Calculus', order: 5, subtopics: [
        { id: 'ib-math-5-1', name: 'Differentiation', description: 'First principles, rules, applications', difficulty: 'standard' },
        { id: 'ib-math-5-2', name: 'Integration', description: 'Indefinite and definite integrals, areas', difficulty: 'standard' },
        { id: 'ib-math-5-3', name: 'Differential Equations', description: 'Separable equations, slope fields', difficulty: 'advanced' },
      ]},
    ]
  },
  {
    id: 'ib-physics-hl',
    name: 'Physics HL',
    curriculum: 'IB',
    level: 'HL',
    icon: '⚛️',
    topics: [
      { id: 'ib-phys-1', name: 'Measurements & Uncertainties', order: 1, subtopics: [
        { id: 'ib-phys-1-1', name: 'SI Units & Measurement', description: 'Fundamental and derived units, significant figures', difficulty: 'beginner' },
        { id: 'ib-phys-1-2', name: 'Uncertainties & Errors', description: 'Absolute, fractional, percentage uncertainties', difficulty: 'standard' },
      ]},
      { id: 'ib-phys-2', name: 'Mechanics', order: 2, subtopics: [
        { id: 'ib-phys-2-1', name: 'Kinematics', description: 'Displacement, velocity, acceleration, equations of motion', difficulty: 'standard' },
        { id: 'ib-phys-2-2', name: 'Forces & Newton\'s Laws', description: 'Free body diagrams, F=ma, friction', difficulty: 'standard' },
        { id: 'ib-phys-2-3', name: 'Work, Energy & Power', description: 'Conservation of energy, kinetic and potential energy', difficulty: 'standard' },
        { id: 'ib-phys-2-4', name: 'Momentum & Impulse', description: 'Conservation of momentum, collisions', difficulty: 'standard' },
      ]},
      { id: 'ib-phys-3', name: 'Thermal Physics', order: 3, subtopics: [
        { id: 'ib-phys-3-1', name: 'Thermal Concepts', description: 'Temperature, heat, internal energy', difficulty: 'standard' },
        { id: 'ib-phys-3-2', name: 'Ideal Gases', description: 'Gas laws, kinetic molecular theory', difficulty: 'standard' },
      ]},
      { id: 'ib-phys-4', name: 'Waves', order: 4, subtopics: [
        { id: 'ib-phys-4-1', name: 'Wave Properties', description: 'Transverse, longitudinal, wave equation', difficulty: 'standard' },
        { id: 'ib-phys-4-2', name: 'Superposition', description: 'Interference, diffraction, standing waves', difficulty: 'advanced' },
      ]},
      { id: 'ib-phys-5', name: 'Electricity & Magnetism', order: 5, subtopics: [
        { id: 'ib-phys-5-1', name: 'Electric Fields', description: 'Coulomb\'s law, field strength, potential', difficulty: 'standard' },
        { id: 'ib-phys-5-2', name: 'DC Circuits', description: 'Ohm\'s law, series/parallel, Kirchhoff\'s laws', difficulty: 'standard' },
        { id: 'ib-phys-5-3', name: 'Magnetic Fields', description: 'Forces on currents, electromagnetic induction', difficulty: 'advanced' },
      ]},
      { id: 'ib-phys-6', name: 'Nuclear & Particle Physics', order: 6, subtopics: [
        { id: 'ib-phys-6-1', name: 'Radioactivity', description: 'Alpha, beta, gamma decay, half-life', difficulty: 'standard' },
        { id: 'ib-phys-6-2', name: 'Nuclear Reactions', description: 'Fission, fusion, mass-energy equivalence', difficulty: 'advanced' },
      ]},
    ]
  },
];

export const cambridgeSubjects: Subject[] = [
  {
    id: 'cam-chemistry-a',
    name: 'Chemistry (9701)',
    curriculum: 'Cambridge',
    level: 'A Level',
    icon: '⚗️',
    topics: [
      { id: 'cam-chem-1', name: 'Atoms, Molecules & Stoichiometry', order: 1, subtopics: [
        { id: 'cam-chem-1-1', name: 'Atomic Structure', description: 'Protons, neutrons, electrons, isotopes', difficulty: 'beginner' },
        { id: 'cam-chem-1-2', name: 'Relative Masses', description: 'Relative atomic mass, molecular mass, formula mass', difficulty: 'standard' },
        { id: 'cam-chem-1-3', name: 'Mole Concept & Calculations', description: 'Moles, empirical formulas, reacting masses', difficulty: 'standard' },
      ]},
      { id: 'cam-chem-2', name: 'Atomic Structure', order: 2, subtopics: [
        { id: 'cam-chem-2-1', name: 'Electron Configuration', description: 'Shells, sub-shells, orbitals, Aufbau principle', difficulty: 'standard' },
        { id: 'cam-chem-2-2', name: 'Ionization Energy', description: 'First and successive ionization energies', difficulty: 'standard' },
      ]},
      { id: 'cam-chem-3', name: 'Chemical Bonding', order: 3, subtopics: [
        { id: 'cam-chem-3-1', name: 'Ionic Bonding', description: 'Formation, properties, dot-and-cross diagrams', difficulty: 'standard' },
        { id: 'cam-chem-3-2', name: 'Covalent Bonding & Shapes', description: 'Single, double, triple bonds, molecular shapes', difficulty: 'standard' },
        { id: 'cam-chem-3-3', name: 'Electronegativity & Polarity', description: 'Bond polarity, dipole moments', difficulty: 'standard' },
        { id: 'cam-chem-3-4', name: 'Intermolecular Forces', description: 'Van der Waals, permanent dipole, hydrogen bonding', difficulty: 'standard' },
      ]},
      { id: 'cam-chem-4', name: 'States of Matter', order: 4, subtopics: [
        { id: 'cam-chem-4-1', name: 'Gas Laws', description: 'Ideal gas equation, kinetic theory', difficulty: 'standard' },
        { id: 'cam-chem-4-2', name: 'Lattice Structures', description: 'Giant ionic, metallic, covalent lattices', difficulty: 'standard' },
      ]},
      { id: 'cam-chem-5', name: 'Chemical Energetics', order: 5, subtopics: [
        { id: 'cam-chem-5-1', name: 'Enthalpy Changes', description: 'Standard enthalpy changes, calorimetry', difficulty: 'standard' },
        { id: 'cam-chem-5-2', name: 'Hess\'s Law', description: 'Energy cycles, Born-Haber cycles', difficulty: 'advanced' },
        { id: 'cam-chem-5-3', name: 'Bond Energies', description: 'Calculating enthalpy changes using bond energies', difficulty: 'standard' },
      ]},
      { id: 'cam-chem-6', name: 'Electrochemistry', order: 6, subtopics: [
        { id: 'cam-chem-6-1', name: 'Redox Reactions', description: 'Oxidation numbers, half-equations, balancing', difficulty: 'standard' },
        { id: 'cam-chem-6-2', name: 'Electrolysis', description: 'Electrolysis of molten and aqueous compounds', difficulty: 'standard' },
        { id: 'cam-chem-6-3', name: 'Electrode Potentials', description: 'Standard electrode potentials, electrochemical cells', difficulty: 'advanced' },
      ]},
      { id: 'cam-chem-7', name: 'Chemical Equilibria', order: 7, subtopics: [
        { id: 'cam-chem-7-1', name: 'Dynamic Equilibrium', description: 'Le Chatelier\'s principle, Kc, Kp', difficulty: 'standard' },
        { id: 'cam-chem-7-2', name: 'Ionic Equilibria', description: 'pH, Ka, Kb, buffer solutions, solubility product', difficulty: 'advanced' },
      ]},
      { id: 'cam-chem-8', name: 'Reaction Kinetics', order: 8, subtopics: [
        { id: 'cam-chem-8-1', name: 'Rates of Reaction', description: 'Rate equations, orders, rate-determining step', difficulty: 'standard' },
        { id: 'cam-chem-8-2', name: 'Catalysis', description: 'Homogeneous and heterogeneous catalysis', difficulty: 'standard' },
      ]},
      { id: 'cam-chem-9', name: 'Organic Chemistry', order: 9, subtopics: [
        { id: 'cam-chem-9-1', name: 'Introduction to Organic Chemistry', description: 'Nomenclature, functional groups, isomerism', difficulty: 'standard' },
        { id: 'cam-chem-9-2', name: 'Hydrocarbons', description: 'Alkanes, alkenes, arenes, reaction mechanisms', difficulty: 'standard' },
        { id: 'cam-chem-9-3', name: 'Halogenoalkanes & Alcohols', description: 'Nucleophilic substitution, elimination, oxidation', difficulty: 'standard' },
        { id: 'cam-chem-9-4', name: 'Carbonyl Compounds', description: 'Aldehydes, ketones, carboxylic acids, esters', difficulty: 'advanced' },
        { id: 'cam-chem-9-5', name: 'Nitrogen Compounds', description: 'Amines, amides, amino acids, proteins', difficulty: 'advanced' },
      ]},
    ]
  },
  {
    id: 'cam-physics-a',
    name: 'Physics (9702)',
    curriculum: 'Cambridge',
    level: 'A Level',
    icon: '⚛️',
    topics: [
      { id: 'cam-phys-1', name: 'Physical Quantities & Units', order: 1, subtopics: [
        { id: 'cam-phys-1-1', name: 'SI Units', description: 'Base and derived units, homogeneity of equations', difficulty: 'beginner' },
        { id: 'cam-phys-1-2', name: 'Measurement Techniques', description: 'Instruments, precision, accuracy', difficulty: 'beginner' },
      ]},
      { id: 'cam-phys-2', name: 'Kinematics', order: 2, subtopics: [
        { id: 'cam-phys-2-1', name: 'Motion Equations', description: 'Displacement-time, velocity-time graphs, suvat equations', difficulty: 'standard' },
        { id: 'cam-phys-2-2', name: 'Projectile Motion', description: 'Horizontal and vertical components, trajectory', difficulty: 'standard' },
      ]},
      { id: 'cam-phys-3', name: 'Dynamics', order: 3, subtopics: [
        { id: 'cam-phys-3-1', name: 'Newton\'s Laws', description: 'Force, mass, acceleration, free body diagrams', difficulty: 'standard' },
        { id: 'cam-phys-3-2', name: 'Momentum', description: 'Linear momentum, impulse, conservation', difficulty: 'standard' },
      ]},
      { id: 'cam-phys-4', name: 'Forces, Density & Pressure', order: 4, subtopics: [
        { id: 'cam-phys-4-1', name: 'Forces & Equilibrium', description: 'Moments, couples, centre of gravity', difficulty: 'standard' },
        { id: 'cam-phys-4-2', name: 'Pressure', description: 'Pressure in fluids, upthrust, Archimedes\' principle', difficulty: 'standard' },
      ]},
      { id: 'cam-phys-5', name: 'Work, Energy & Power', order: 5, subtopics: [
        { id: 'cam-phys-5-1', name: 'Energy Conservation', description: 'Kinetic, potential, work-energy theorem', difficulty: 'standard' },
        { id: 'cam-phys-5-2', name: 'Power & Efficiency', description: 'Power calculations, energy transformations', difficulty: 'standard' },
      ]},
      { id: 'cam-phys-6', name: 'Waves', order: 6, subtopics: [
        { id: 'cam-phys-6-1', name: 'Progressive Waves', description: 'Transverse, longitudinal, wave equation', difficulty: 'standard' },
        { id: 'cam-phys-6-2', name: 'Superposition', description: 'Interference, diffraction, stationary waves', difficulty: 'advanced' },
      ]},
      { id: 'cam-phys-7', name: 'Electricity', order: 7, subtopics: [
        { id: 'cam-phys-7-1', name: 'Current, p.d., Resistance', description: 'Ohm\'s law, I-V characteristics, resistivity', difficulty: 'standard' },
        { id: 'cam-phys-7-2', name: 'DC Circuits', description: 'Kirchhoff\'s laws, potential dividers', difficulty: 'standard' },
      ]},
      { id: 'cam-phys-8', name: 'Nuclear Physics', order: 8, subtopics: [
        { id: 'cam-phys-8-1', name: 'Atomic Models', description: 'Rutherford scattering, nuclear structure', difficulty: 'standard' },
        { id: 'cam-phys-8-2', name: 'Radioactivity', description: 'Types of radiation, decay equations, half-life', difficulty: 'standard' },
      ]},
    ]
  },
  {
    id: 'cam-biology-a',
    name: 'Biology (9700)',
    curriculum: 'Cambridge',
    level: 'A Level',
    icon: '🧬',
    topics: [
      { id: 'cam-bio-1', name: 'Cell Structure', order: 1, subtopics: [
        { id: 'cam-bio-1-1', name: 'Cell Theory & Microscopy', description: 'Light and electron microscopes, cell measurements', difficulty: 'beginner' },
        { id: 'cam-bio-1-2', name: 'Cell Organelles', description: 'Nucleus, mitochondria, ER, Golgi, ribosomes', difficulty: 'standard' },
      ]},
      { id: 'cam-bio-2', name: 'Biological Molecules', order: 2, subtopics: [
        { id: 'cam-bio-2-1', name: 'Carbohydrates & Lipids', description: 'Monosaccharides, polysaccharides, triglycerides', difficulty: 'standard' },
        { id: 'cam-bio-2-2', name: 'Proteins & Enzymes', description: 'Amino acids, protein structure, enzyme kinetics', difficulty: 'standard' },
        { id: 'cam-bio-2-3', name: 'Nucleic Acids', description: 'DNA, RNA structure, replication', difficulty: 'standard' },
      ]},
      { id: 'cam-bio-3', name: 'Cell Membranes & Transport', order: 3, subtopics: [
        { id: 'cam-bio-3-1', name: 'Membrane Structure', description: 'Fluid mosaic model, membrane proteins', difficulty: 'standard' },
        { id: 'cam-bio-3-2', name: 'Transport Mechanisms', description: 'Diffusion, osmosis, active transport, endocytosis', difficulty: 'standard' },
      ]},
      { id: 'cam-bio-4', name: 'Genetics & Inheritance', order: 4, subtopics: [
        { id: 'cam-bio-4-1', name: 'Cell Division', description: 'Mitosis, meiosis, significance of each', difficulty: 'standard' },
        { id: 'cam-bio-4-2', name: 'Inheritance Patterns', description: 'Monohybrid, dihybrid crosses, sex linkage', difficulty: 'advanced' },
        { id: 'cam-bio-4-3', name: 'Gene Technology', description: 'Genetic engineering, PCR, electrophoresis', difficulty: 'advanced' },
      ]},
      { id: 'cam-bio-5', name: 'Ecology', order: 5, subtopics: [
        { id: 'cam-bio-5-1', name: 'Energy & Ecosystems', description: 'Food chains, energy transfer, productivity', difficulty: 'standard' },
        { id: 'cam-bio-5-2', name: 'Biodiversity', description: 'Species diversity, conservation', difficulty: 'standard' },
      ]},
    ]
  },
  {
    id: 'cam-math-a',
    name: 'Mathematics (9709)',
    curriculum: 'Cambridge',
    level: 'A Level',
    icon: '📐',
    topics: [
      { id: 'cam-math-1', name: 'Pure Mathematics 1', order: 1, subtopics: [
        { id: 'cam-math-1-1', name: 'Quadratics', description: 'Completing the square, discriminant, quadratic formula', difficulty: 'standard' },
        { id: 'cam-math-1-2', name: 'Functions', description: 'Domain, range, composite, inverse functions', difficulty: 'standard' },
        { id: 'cam-math-1-3', name: 'Coordinate Geometry', description: 'Equations of lines, circles, intersections', difficulty: 'standard' },
        { id: 'cam-math-1-4', name: 'Trigonometry', description: 'Trigonometric ratios, identities, equations', difficulty: 'standard' },
        { id: 'cam-math-1-5', name: 'Differentiation', description: 'Basic rules, tangents, normals, stationary points', difficulty: 'standard' },
        { id: 'cam-math-1-6', name: 'Integration', description: 'Reverse of differentiation, definite integrals, areas', difficulty: 'standard' },
      ]},
      { id: 'cam-math-2', name: 'Pure Mathematics 2 & 3', order: 2, subtopics: [
        { id: 'cam-math-2-1', name: 'Algebra', description: 'Factor theorem, partial fractions, binomial expansion', difficulty: 'advanced' },
        { id: 'cam-math-2-2', name: 'Logarithms & Exponentials', description: 'Laws of logarithms, exponential equations', difficulty: 'standard' },
        { id: 'cam-math-2-3', name: 'Further Calculus', description: 'Chain, product, quotient rules, integration techniques', difficulty: 'advanced' },
        { id: 'cam-math-2-4', name: 'Vectors', description: 'Vector algebra, scalar product, lines in 3D', difficulty: 'advanced' },
      ]},
      { id: 'cam-math-3', name: 'Mechanics', order: 3, subtopics: [
        { id: 'cam-math-3-1', name: 'Forces & Equilibrium', description: 'Resolving forces, moments, equilibrium conditions', difficulty: 'standard' },
        { id: 'cam-math-3-2', name: 'Kinematics', description: 'Motion in a straight line, variable acceleration', difficulty: 'standard' },
        { id: 'cam-math-3-3', name: 'Newton\'s Laws of Motion', description: 'Connected particles, pulleys, inclined planes', difficulty: 'advanced' },
      ]},
      { id: 'cam-math-4', name: 'Probability & Statistics', order: 4, subtopics: [
        { id: 'cam-math-4-1', name: 'Statistical Measures', description: 'Mean, variance, standard deviation, cumulative frequency', difficulty: 'standard' },
        { id: 'cam-math-4-2', name: 'Probability', description: 'Conditional probability, tree diagrams, Venn diagrams', difficulty: 'standard' },
        { id: 'cam-math-4-3', name: 'Distributions', description: 'Binomial, normal distributions, hypothesis testing', difficulty: 'advanced' },
      ]},
    ]
  },
];

export const cbcSubjects: Subject[] = [
  {
    id: 'cbc-integrated-science',
    name: 'Integrated Science',
    curriculum: 'CBC',
    level: 'Senior School',
    icon: '🔬',
    topics: [
      { id: 'cbc-sci-1', name: 'Scientific Investigation', order: 1, subtopics: [
        { id: 'cbc-sci-1-1', name: 'Scientific Method', description: 'Hypothesis, experimentation, data analysis', difficulty: 'beginner' },
        { id: 'cbc-sci-1-2', name: 'Laboratory Safety', description: 'Safety equipment, procedures, hazard symbols', difficulty: 'beginner' },
      ]},
      { id: 'cbc-sci-2', name: 'Matter & Materials', order: 2, subtopics: [
        { id: 'cbc-sci-2-1', name: 'Classification of Matter', description: 'Elements, compounds, mixtures, separation techniques', difficulty: 'beginner' },
        { id: 'cbc-sci-2-2', name: 'Atomic Structure', description: 'Atoms, ions, periodic table basics', difficulty: 'standard' },
        { id: 'cbc-sci-2-3', name: 'Chemical Reactions', description: 'Types of reactions, balancing equations', difficulty: 'standard' },
      ]},
      { id: 'cbc-sci-3', name: 'Energy', order: 3, subtopics: [
        { id: 'cbc-sci-3-1', name: 'Forms of Energy', description: 'Kinetic, potential, thermal, electrical energy', difficulty: 'beginner' },
        { id: 'cbc-sci-3-2', name: 'Energy Transformations', description: 'Conservation of energy, efficiency', difficulty: 'standard' },
        { id: 'cbc-sci-3-3', name: 'Electricity', description: 'Circuits, current, voltage, resistance', difficulty: 'standard' },
      ]},
      { id: 'cbc-sci-4', name: 'The Living World', order: 4, subtopics: [
        { id: 'cbc-sci-4-1', name: 'Cell Biology', description: 'Cell structure, function, and organization', difficulty: 'standard' },
        { id: 'cbc-sci-4-2', name: 'Body Systems', description: 'Digestive, circulatory, respiratory systems', difficulty: 'standard' },
        { id: 'cbc-sci-4-3', name: 'Ecology', description: 'Ecosystems, food webs, adaptation', difficulty: 'standard' },
      ]},
      { id: 'cbc-sci-5', name: 'Earth & Space', order: 5, subtopics: [
        { id: 'cbc-sci-5-1', name: 'Earth\'s Structure', description: 'Layers of the earth, rocks, minerals', difficulty: 'standard' },
        { id: 'cbc-sci-5-2', name: 'Weather & Climate', description: 'Atmospheric conditions, climate change', difficulty: 'standard' },
      ]},
    ]
  },
  {
    id: 'cbc-mathematics',
    name: 'Mathematics',
    curriculum: 'CBC',
    level: 'Senior School',
    icon: '📐',
    topics: [
      { id: 'cbc-math-1', name: 'Numbers & Operations', order: 1, subtopics: [
        { id: 'cbc-math-1-1', name: 'Number Systems', description: 'Natural, whole, integers, rational, real numbers', difficulty: 'beginner' },
        { id: 'cbc-math-1-2', name: 'Fractions & Decimals', description: 'Operations with fractions and decimals', difficulty: 'beginner' },
        { id: 'cbc-math-1-3', name: 'Indices & Logarithms', description: 'Laws of indices, introduction to logarithms', difficulty: 'standard' },
      ]},
      { id: 'cbc-math-2', name: 'Algebra', order: 2, subtopics: [
        { id: 'cbc-math-2-1', name: 'Expressions & Equations', description: 'Simplifying, solving linear and quadratic equations', difficulty: 'standard' },
        { id: 'cbc-math-2-2', name: 'Inequalities', description: 'Linear inequalities, graphical representation', difficulty: 'standard' },
        { id: 'cbc-math-2-3', name: 'Sequences & Patterns', description: 'Arithmetic and geometric sequences', difficulty: 'standard' },
      ]},
      { id: 'cbc-math-3', name: 'Geometry & Measurement', order: 3, subtopics: [
        { id: 'cbc-math-3-1', name: 'Shapes & Properties', description: 'Angles, triangles, circles, polygons', difficulty: 'beginner' },
        { id: 'cbc-math-3-2', name: 'Perimeter, Area & Volume', description: 'Calculations for 2D and 3D shapes', difficulty: 'standard' },
        { id: 'cbc-math-3-3', name: 'Coordinate Geometry', description: 'Plotting points, distance, midpoint', difficulty: 'standard' },
      ]},
      { id: 'cbc-math-4', name: 'Statistics & Probability', order: 4, subtopics: [
        { id: 'cbc-math-4-1', name: 'Data Collection & Representation', description: 'Tables, graphs, charts', difficulty: 'beginner' },
        { id: 'cbc-math-4-2', name: 'Measures of Central Tendency', description: 'Mean, median, mode', difficulty: 'standard' },
        { id: 'cbc-math-4-3', name: 'Probability', description: 'Basic probability, combined events', difficulty: 'standard' },
      ]},
    ]
  },
  {
    id: 'cbc-english',
    name: 'English',
    curriculum: 'CBC',
    level: 'Senior School',
    icon: '📖',
    topics: [
      { id: 'cbc-eng-1', name: 'Grammar & Usage', order: 1, subtopics: [
        { id: 'cbc-eng-1-1', name: 'Parts of Speech', description: 'Nouns, verbs, adjectives, adverbs, prepositions', difficulty: 'beginner' },
        { id: 'cbc-eng-1-2', name: 'Sentence Structure', description: 'Simple, compound, complex sentences', difficulty: 'standard' },
        { id: 'cbc-eng-1-3', name: 'Tenses', description: 'Past, present, future tenses and their forms', difficulty: 'standard' },
      ]},
      { id: 'cbc-eng-2', name: 'Reading & Comprehension', order: 2, subtopics: [
        { id: 'cbc-eng-2-1', name: 'Reading Strategies', description: 'Skimming, scanning, intensive reading', difficulty: 'standard' },
        { id: 'cbc-eng-2-2', name: 'Literary Analysis', description: 'Themes, characters, setting, plot', difficulty: 'standard' },
      ]},
      { id: 'cbc-eng-3', name: 'Writing Skills', order: 3, subtopics: [
        { id: 'cbc-eng-3-1', name: 'Essay Writing', description: 'Narrative, descriptive, argumentative essays', difficulty: 'standard' },
        { id: 'cbc-eng-3-2', name: 'Creative Writing', description: 'Short stories, poetry, dialogue', difficulty: 'standard' },
        { id: 'cbc-eng-3-3', name: 'Formal Writing', description: 'Letters, reports, summaries', difficulty: 'standard' },
      ]},
    ]
  },
];

export const allSubjects = [...ibSubjects, ...cambridgeSubjects, ...cbcSubjects];

export const curricula = [
  { id: 'ib', name: 'International Baccalaureate (IB)', code: 'IB' as const, grades: ['MYP 1', 'MYP 2', 'MYP 3', 'MYP 4', 'MYP 5', 'DP1', 'DP2'], subjects: ibSubjects },
  { id: 'cambridge', name: 'Cambridge International', code: 'Cambridge' as const, grades: ['IGCSE Year 1', 'IGCSE Year 2', 'AS Level', 'A Level'], subjects: cambridgeSubjects },
  { id: 'cbc', name: 'Competency-Based Curriculum (CBC)', code: 'CBC' as const, grades: ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'], subjects: cbcSubjects },
];
