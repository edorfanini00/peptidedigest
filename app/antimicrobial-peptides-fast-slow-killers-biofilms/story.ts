import type { NewsroomStory } from "@/components/NewsroomArticle";

export const story: NewsroomStory = {
  "slug": "antimicrobial-peptides-fast-slow-killers-biofilms",
  "title": "Slower antimicrobial peptides reach deeper into biofilms",
  "description": "Single-cell imaging sorted 14 antimicrobial peptides into two classes. Why the slower class spreads through dense bacteria and stopped biofilm growth.",
  "date": "2026-12-07T08:25:00-05:00",
  "type": "NewsArticle",
  "category": "Antimicrobial research",
  "image": "antimicrobialBench20261207",
  "notice": "This article describes laboratory microbiology in Escherichia coli. It is not a treatment, a dosing recommendation or guidance for human use. The research is separate from IQON Labs and its catalog.",
  "lead": "Antimicrobial peptides come in two kinds, and the slower kind reaches further. Writing in Nature Microbiology on November 24, researchers in Christine Jacobs-Wagner's laboratory at Stanford report watching 14 host defense peptides act on single Escherichia coli cells under one standard set of conditions. The fastest killers were soaked up by the first bacteria they met, leaving too little peptide behind to stop the rest. Peptides that worked more gradually spread through crowded populations and halted biofilm growth in the same experiments.[1]",
  "sections": [
    {
      "title": "What antimicrobial peptides are, and why resistance makes them interesting",
      "id": "what-antimicrobial-peptides-are",
      "paragraphs": [
        "Antimicrobial peptides are short chains of amino acids that living things make as a first line of defense against microbes. They occur across all domains of life, and more than 2,500 have been identified in animals alone. Most share two features: they carry a positive charge at the pH of the body and have separate water-loving and fat-loving faces, which lets them interact with the negatively charged surface of a bacterial cell.[1] Our [introduction to peptides](/what-are-peptides) covers the chemistry of these chains in more detail.",
        "The 14 peptides in this study came from a wide range of animals, including humans, mice, cattle, pigs, camels, dolphins, a frog, a moth, a honey bee and the horseshoe crab.[2][3] They vary in length, charge, three-dimensional shape and chemical detail, from internal disulfide bonds to an [amide group capping the end of the chain](/peptide-n-terminal-acetylation-c-terminal-amidation).[2]",
        "Interest in these molecules is practical. The World Health Organization reports that bacterial antimicrobial resistance was associated with more than 4.7 million deaths worldwide in 2021, and that roughly one in six laboratory-confirmed bacterial infections in 2023 did not respond to antibiotics. Few new medicines are in development.[4] Antimicrobial peptides attract attention because of their broad activity, their low tendency to provoke resistance and their roles in signaling to the immune system.[1]"
      ]
    },
    {
      "title": "Why watching one cell at a time changed the answer",
      "id": "single-cell-time-lapse",
      "paragraphs": [
        "Most earlier work measured what a peptide did to a whole bacterial population at a single moment. That makes it hard to separate the event that stops a cell growing from everything that follows, and studies rarely used the same conditions, so comparisons between peptides carried a hidden asterisk.[1]",
        "The Stanford team combined time-lapse fluorescence microscopy, microfluidic devices and computational image analysis to follow individual cells. They built an E. coli strain carrying one fluorescent protein loose in the periplasm, the compartment between the two membranes of this kind of bacterium, and a second fluorescent protein in the cytoplasm. Losing or mixing those signals reports which membrane became leaky, and when.[1]",
        "Every peptide was added at twice its minimum inhibitory concentration, the smallest amount that stops growth in a standard test. Working at a matched multiple of each peptide's own threshold, rather than a matched number of micrograms, is what made the 14 comparable.[1]",
        "The choice of readout mattered. The team also included SYTOX Green, a dye widely used as a membrane-damage indicator, and found its signal varied so much across the 14 peptides that no single threshold worked. The fluorescent proteins gave the reliable measure instead.[1] Readouts that depend on an added fluorescent molecule can shape the answer, a problem we have covered in [fluorescent peptide labels](/fluorescent-peptide-labels-change-experiment)."
      ]
    },
    {
      "title": "Two classes, defined by timing",
      "id": "two-classes-timing",
      "paragraphs": [
        "Comparing when growth stopped with when the inner membrane became leaky split the panel in two. In class I, the two events coincided, and growth stopped abruptly. Class I contains LL-37, the mouse peptide CRAMP, cecropin A, magainin-2, tachyplesin-1, protegrin-1, melittin, human beta-defensin 3, indolicidin and the dolphin peptide Tur1B.[1]",
        "In class II, which contains PR-39, bactenecin-7, camel bactenecin and Tur1A, inner-membrane leakage came after growth had already slowed, or not at all. Growth inhibition arrived gradually rather than as a sudden stop.[1]",
        "The split is about timing, not about whether a peptide touches membranes. All 14 showed some inner-membrane permeabilizing activity, including the proline-rich peptides usually described as membrane-inactive near their minimum inhibitory concentration. In more than 60% of cells treated with PR-39 the inner membrane did become permeable; it simply happened too late to be the cause of the arrest.[1]",
        "Class I divides again by what happens to the outer membrane. Type A peptides, including cecropin A, tachyplesin-1, protegrin-1, LL-37, CRAMP and magainin-2, opened both membranes at about the same time, releasing the cell's contents. Type B peptides, including indolicidin, Tur1B and human beta-defensin 3, opened the inner membrane while the outer membrane stayed intact, keeping those contents inside. Melittin sat between the two, with outer-membrane permeabilization in 86 of 147 cells.[1]",
        "The authors point out what that could mean for the immune system: a peptide that spills bacterial proteins into the surroundings leaves the immune system something to react to, and one that keeps them inside does not. Raising the concentration tenfold, which the team did for every peptide except human beta-defensin 3, sped the kinetics up without moving any tested peptide between classes, so the grouping is not an artifact of a single dose.[1][2]"
      ]
    },
    {
      "title": "One principle all 14 shared",
      "id": "ribosome-dna-principle",
      "paragraphs": [
        "Inside a growing E. coli cell, ribosomes, the machines that build proteins, are largely pushed out of the dense tangle of DNA, so the two signals sit in different places. Using a strain that labels ribosomes and DNA in different colors, the researchers found that every peptide in the panel caused the two signals to mix briefly at the moment growth stopped, then separate again as the DNA compacted.[1]",
        "That mixing indicates the loss of polysomes, the strings of ribosomes actively translating a message, which is a signature of stalled protein synthesis. Class II peptides produced the same event with slower, broader kinetics. The two classes therefore differ in how fast they act, not in the kind of trouble they cause.[1]",
        "Fluorescently tagged versions of six peptides, three from each class, all accumulated with the ribosomes and avoided the DNA. The authors read this as evidence that ribosomes are a major intracellular target and an abundant sink for positively charged peptides. They also note the caution it implies: LL-37 and tachyplesin-1 bind DNA in a test tube, yet inside a living cell they were clearly excluded from it.[1]"
      ]
    },
    {
      "title": "Why speed turns into a disadvantage",
      "id": "speed-trade-off",
      "paragraphs": [
        "The tagged peptides showed where the trade-off comes from. Within ten minutes of growth stopping, the class I peptides had accumulated inside cells in large amounts, while the class II peptides gave a signal roughly 400 to 1,000 times lower at the same point.[1]",
        "To see what that does in a crowd, the team used a microfluidic device with wide trenches packed with bacteria, fed by a flowing stream of peptide, so that the cells at the mouth of the trench meet the peptide first. That arrangement imitates the way a gut lining or an immune cell releases these molecules from one side.[1]",
        "Class I peptides stopped the growth of cells at the entrance and left the rest untouched. The protected cells underneath kept dividing and pushed the arrested cells out of the trench, so the population replaced itself. An accidental discovery helped here. LL-37 glows faintly on its own at 30 degrees Celsius, which let the researchers watch the peptide pile up into a bright crust in the front rank of cells. In empty trenches the same peptide diffused through freely, which rules out a simple diffusion limit: the peptide was being soaked up.[1]",
        "Ten times the concentration did not solve it. At that dose, LL-37 and cecropin A still produced the same front-limited inhibition. All four class II peptides, by contrast, suppressed growth along the entire trench.[1]"
      ]
    },
    {
      "title": "What happened in biofilms",
      "id": "biofilm-results",
      "paragraphs": [
        "Biofilms are dense communities of bacteria wrapped in a matrix they secrete, and they underlie many long-running infections. Because they combine a crowd with a physical barrier, the researchers tested whether the trade-off survived in one.[1]",
        "They grew biofilms from a clinical E. coli isolate engineered to glow green, then added three peptides from each class at twice the minimum inhibitory concentration. The three class I peptides, LL-37, cecropin A and indolicidin, damaged some membranes but failed to stop the biofilm growing, dispersing and then overgrowing the surrounding medium. Indolicidin, the only one of the three that leaves the outer membrane largely intact, delayed that outcome modestly.[1]",
        "The three class II peptides, Tur1A, bactenecin-7 and PR-39, halted biofilm growth and prevented the dispersal and overgrowth that followed in every other condition.[1]",
        "The parallel between the packed trenches and the biofilms supports a specific reading: crowding alone, not only the protective matrix, contributes to a biofilm's resilience against fast-acting host peptides.[1]"
      ]
    },
    {
      "title": "What this changes for designing new candidates",
      "id": "design-implications",
      "paragraphs": [
        "Chemists building synthetic mimics have mostly copied the fast, membrane-disrupting peptides, on the reasonable assumption that strong membrane activity is the goal. For biofilm infections, this evidence argues the other way. Stanford's own account of the research, which is a university describing its researchers' results, puts the consequence plainly. Senior author Christine Jacobs-Wagner: \"If the goal is to have something work against biofilms, which contribute to many chronic infections due to their antibiotic resistance, it would be better to design something that mimics the Class 2 antimicrobial peptides.\"[3]",
        "Sequence alone will not tell a designer which class a molecule belongs to. The synthetic peptide DJK-5, which contains no proline and is built from mirror-image amino acids, behaved like the proline-rich class II peptides, while three peptoids, protease-resistant mimics with their side chains moved onto the backbone nitrogen, behaved like class I.[1] First author Alessio Fragasso framed the pattern as a rule of thumb: \"From these experiments, we speculate that the longer the gap between stopping the bacteria's growth and puncturing the membrane, the farther a peptide can spread through a dense population.\"[3]",
        "The limits are real and the authors state them. Everything here was measured in E. coli, mostly one laboratory strain, under one set of growth conditions and at a matched multiple of each peptide's minimum inhibitory concentration. The assay cannot see damage that lets through molecules smaller than the dye used, so subtler membrane effects could be missed. There are no animal results and no clinical results, and nothing in the work makes any peptide a treatment.[1]",
        "The next test is already named. The lab says it will put both classes against bacteria other than E. coli, including multidrug-resistant species, and work toward predicting a peptide's behavior from its amino acid sequence, with more than 6,000 antimicrobial peptides already reported to learn from.[3] A second species behaving the same way would turn a result about one bacterium into a design rule; a species that breaks the pattern would be just as informative, and either way the measurement now exists to tell them apart."
      ]
    }
  ],
  "faqs": [],
  "related": [
    {
      "url": "/what-are-peptides",
      "title": "What peptides are: structure, synthesis and testing"
    },
    {
      "url": "/fluorescent-peptide-labels-change-experiment",
      "title": "How a fluorescent label can change the experiment it reveals"
    },
    {
      "url": "/scorpion-venom-peptide-opis16a-truncation",
      "title": "Shortening a scorpion venom peptide to 16 residues"
    }
  ],
  "sources": [
    {
      "id": 1,
      "url": "https://www.nature.com/articles/s41564-026-02539-5",
      "title": "Fragasso and colleagues, Time-resolved single-cell phenotyping identifies two major classes of antimicrobial peptides with shared principles and key trade-offs, Nature Microbiology (2026)",
      "doi": "10.1038/s41564-026-02539-5"
    },
    {
      "id": 2,
      "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs41564-026-02539-5/MediaObjects/41564_2026_2539_MOESM1_ESM.pdf",
      "title": "Fragasso and colleagues, Supplementary Information: peptide sequences, sources and concentration note (2026)"
    },
    {
      "id": 3,
      "url": "https://humsci.stanford.edu/feature/biologists-sort-bacteria-killing-peptides-speed",
      "title": "Stanford School of Humanities and Sciences, Biologists sort bacteria-killing peptides by speed (24 November 2026)"
    },
    {
      "id": 4,
      "url": "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance",
      "title": "World Health Organization, Antimicrobial resistance fact sheet"
    }
  ]
};
