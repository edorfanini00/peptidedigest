import type { NewsroomStory } from "@/components/NewsroomArticle";

export const story: NewsroomStory = {
  "slug": "merck-continuous-n-to-c-peptide-synthesis",
  "title": "Merck's continuous N-to-C peptide synthesis cuts isolation steps",
  "description": "Merck's N-to-C peptide synthesis joins repeated couplings without intermediate isolation. What the Nature study made, how it reduces waste, and what scale-up must prove.",
  "date": "2026-12-06T13:30:00-05:00",
  "type": "NewsArticle",
  "category": "Peptide manufacturing",
  "image": "continuousNcps20261203",
  "notice": "This article explains manufacturing research, not a synthesis protocol or guidance for human use. The research described is separate from IQON Labs and its catalog.",
  "lead": "Merck researchers have demonstrated a way to build peptides in the N-to-C direction without isolating the growing chain after each coupling. Their Nature study combines repeated bond formation with tight control of amino-acid stereochemistry, offering a less stop-start route to molecules including semaglutide and degarelix.[1]",
  "sections": [
    {
      "title": "The usual direction carries a workload",
      "id": "usual-peptide-synthesis",
      "paragraphs": [
        "A peptide has two different ends: an amino end, called the N-terminus, and a carboxyl end, called the C-terminus. Conventional chemical synthesis usually builds from C to N. In solid-phase peptide synthesis, the first amino acid is attached to a resin, and the chain grows while that support holds it in place.[3][5]",
        "Each addition involves more than making a bond. Protecting groups temporarily block reactive sites so that amino acids join in the intended order. A common approach removes an Fmoc protecting group, couples the next protected amino acid and washes away soluble leftovers. Our [guide to solid-phase peptide synthesis](/solid-phase-peptide-synthesis-chain-building) follows that cycle in detail.[5]",
        "This approach is reliable enough to underpin much of peptide manufacturing, but repeated reactions, deprotection and washing consume reagents and solvents. The challenge is to keep the control while reducing the number of operations surrounding each useful bond.[4][5]"
      ]
    },
    {
      "title": "Why building the other way was hard",
      "id": "direction-and-epimerization",
      "paragraphs": [
        "N-to-C synthesis extends the opposite end of the chain. That can reduce the need to repeatedly protect and expose the incoming amino group, but it creates a different chemical problem: activating the growing chain's carboxyl end can alter the stereochemistry of its terminal amino acid.[3]",
        "Stereochemistry describes how atoms are arranged in three dimensions. Epimerization changes the configuration at one stereochemical center, producing an unwanted version of a residue rather than simply failing to add the next one. Keeping the sequence right is not enough if part of the chain acquires the wrong three-dimensional arrangement.[3]",
        "The direction itself is not new. In 2023, researchers led by Toshifumi Tatsumi reported N-to-C synthesis with minimal protecting groups and a reusable additive that suppressed epimerization. They demonstrated a nine-residue peptide, but their sequence still used workups and purification between stages. The new Merck work focuses on joining successive couplings without those intermediate isolations.[1][3]"
      ]
    },
    {
      "title": "What continuous means in this study",
      "id": "continuous-coupling-and-flow",
      "paragraphs": [
        "The Nature paper appeared online November 23. It reports seven consecutive couplings, an average yield of at least 95% per coupling and epimerization of no more than 1.0%. These are reported performance measures for the method, not a guarantee that any chosen sequence will give the same result.[1]",
        "The starting amino acids or peptide fragments have unprotected N and C ends. That wording matters: it does not mean the entire synthesis is free of protecting groups. The experimental examples still use protected side chains and remove protection later. The change concerns how the chain can be extended without isolating a new intermediate after every coupling.[1][2]",
        "The method accepts all 20 canonical amino acids, the standard set used to build proteins, as well as a range of non-canonical building blocks. It also couples peptide fragments, allowing longer chains to be assembled from pieces rather than only one amino acid at a time.[1]",
        "The team separately developed a flow synthesizer, which moves reaction mixtures through connected equipment. Continuous chain assembly and flow hardware are related advances, but they are not interchangeable descriptions: avoiding intermediate isolation is a chemical process feature, while flow describes how material travels through the apparatus.[1][2]"
      ]
    },
    {
      "title": "From a chain-building idea to measured products",
      "id": "products-scale-and-purity",
      "paragraphs": [
        "The demonstrations included a seven-residue fragment of tirzepatide, degarelix, an engineered 14-residue macrocycle and semaglutide. A macrocycle is a large ring-shaped molecule. Making the tirzepatide fragment is not the same as making the complete medicine, whereas the other named examples include completed peptide targets.[1]",
        "The experimental supplement reports 3.0 grams of purified degarelix, with 97.15% purity by high-performance liquid chromatography, or HPLC. That technique separates components and measures their signals. This was a gram-scale synthesis demonstration, not a commercial production campaign.[2]",
        "Semaglutide illustrates why the material descriptions need care. The team recovered 14.6 grams of crude solid containing 6.27 grams of semaglutide by assay, with 73.0% purity by ultra-performance liquid chromatography. Preparative HPLC then purified the material, with 68% recovery at that step. Crude solid weight, measured peptide content and chromatographic purity answer different questions.[2]",
        "The supplement defines reaction assay yield as the desired product measured in the reaction mixture before purification, and isolated yield as purified product recovered after isolation. A strong coupling yield therefore does not remove the need to recover, purify and characterize the final chain.[2]"
      ]
    },
    {
      "title": "Why fewer isolations can matter at manufacturing scale",
      "id": "waste-and-process-mass-intensity",
      "paragraphs": [
        "An isolation separates a product from its reaction mixture so it can be handled before the next stage. Avoiding repeated isolations can reduce the surrounding material use. The Nature authors report about tenfold fewer isolations and up to about a hundredfold less waste for their approach. The upper-end waste figure is a result of their process comparisons, not a universal reduction for every peptide or factory.[1][2]",
        "The broader manufacturing problem is substantial. A 2024 study by members of the American Chemical Society Green Chemistry Institute Pharmaceutical Roundtable compiled data on 40 peptide processes from 14 companies. It reported an average process mass intensity of approximately 13,000 for solid-phase peptide synthesis.[4]",
        "Process mass intensity, or PMI, is the mass of materials used per mass of product. It counts raw materials, reagents and solvents, so a PMI of 13,000 means roughly 13,000 kilograms of inputs for each kilogram of product, not that much peptide and not necessarily that much hazardous waste. Solvents are the largest contributor. The metric also leaves out factors such as energy use and the environmental burden of making the starting materials.[4]",
        "The accounting boundary matters. For semaglutide, the new supplement reports a synthesis PMI of 918 based on specified starting components and 6.27 grams of peptide by assay, before the subsequent preparative purification. Dividing the roundtable's whole-process average by that number would mix different process boundaries and products. A manufacturing comparison needs to include the same stages on both sides.[2][4]",
        "As demand for peptide medicines grows, less solvent and fewer repeated separations could help manufacturers increase output without multiplying every supporting operation. The benefit will depend on how much material the complete process saves, including its purification stages.[1][4]"
      ]
    },
    {
      "title": "The next test is a complete production process",
      "id": "manufacturing-next-test",
      "paragraphs": [
        "This is research by an industrial team with an interest in its success. Merck & Co. Process Research and Development and Analytical Research and Development staff worked with MSD China. Pharmaron and SynTheAll also contributed. Their demonstrations establish a useful synthetic capability; they do not report commercial adoption of this route.[1][2]",
        "Larger-scale use will need to retain control of impurities and reproducibility while accounting for final purification and recovery. Those downstream stages can consume substantial material even after chain assembly becomes more efficient. The reported gram-scale products and flow apparatus are progress toward that task, not evidence that every scale-up question is settled.[2][4]",
        "The advance is that N-to-C chemistry can do more than form an isolated bond with good selectivity. It can sustain a sequence of couplings, carry fragments into longer targets and reduce the repeated handling around assembly. Following those gains through purification and larger production runs will show how much of the laboratory improvement reaches peptide manufacturing.[1][2]"
      ]
    }
  ],
  "faqs": [],
  "related": [
    {
      "url": "/solid-phase-peptide-synthesis-chain-building",
      "title": "How solid-phase synthesis builds a peptide chain"
    }
  ],
  "sources": [
    {
      "id": 1,
      "url": "https://www.nature.com/articles/s41586-026-11448-w",
      "title": "Yin and colleagues, Continuous N-to-C Peptide Synthesis, Nature (2026), abstract"
    },
    {
      "id": 2,
      "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs41586-026-11448-w/MediaObjects/41586_2026_11448_MOESM1_ESM.pdf",
      "title": "Yin and colleagues, Supplementary Information: experimental details and product analyses (2026)"
    },
    {
      "id": 3,
      "url": "https://www.nature.com/articles/s42004-023-01030-0",
      "title": "Tatsumi and colleagues, Practical N-to-C peptide synthesis with minimal protecting groups (2023)"
    },
    {
      "id": 4,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11002941/",
      "title": "Kekessie and colleagues, Process Mass Intensity: a cross-company analysis of peptide manufacturing (2024)"
    },
    {
      "id": 5,
      "url": "https://www.beilstein-journals.org/bjoc/articles/10/118",
      "title": "Mäde and colleagues, Automated solid-phase peptide synthesis to obtain therapeutic peptides (2014)"
    }
  ]
};
