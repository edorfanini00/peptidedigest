import type { NewsroomStory } from "@/components/NewsroomArticle";

export const story: NewsroomStory = {
  "slug": "what-are-peptideins-microproteins-human-proteome",
  "title": "What are peptideins? The new category in the human proteome",
  "description": "Peptideins are molecules with proven translation but unproven function. What the TransCODE Nature study established, how microproteins differ, and what remains open.",
  "date": "2026-12-07T08:25:00-05:00",
  "type": "Article",
  "category": "Peptide biology",
  "image": "peptideinProteomics20261207",
  "notice": "This explainer covers genome annotation and laboratory research. It is not medical, treatment or human-use guidance, and the research described is separate from IQON Labs and its catalog.",
  "lead": "A peptidein is a molecule the body demonstrably makes, but whose job nobody has yet demonstrated. The TransCODE Consortium proposed the term in Nature in May 2026 for reading frames with experimental evidence of translation and protein synthesis, where that evidence still falls short of what reference catalogs require before calling something a protein-coding gene. Of 7,264 non-canonical reading frames the consortium examined, about a quarter produced peptides detectable across 95,520 proteomics experiments, and the paper sets out 121 initial peptidein annotations.[1]",
  "sections": [
    {
      "title": "What a peptidein is",
      "id": "what-is-a-peptidein",
      "paragraphs": [
        "The consortium defines a peptidein as a reading frame with experimentally confirmed RNA translation and protein synthesis, for which the data are currently insufficient to claim conventional protein-coding gene status.[1] The word carries its own uncertainty, which is the point of it.",
        "Behind that definition sits a distinction worth holding onto. Detecting a molecule and annotating a gene are different acts. Protein identification means someone measured the molecule; protein-coding gene annotation has historically meant the translated product does something in the organism. Thousands of short reading frames now have good evidence for the first and none for the second, and the category exists so that they can be recorded rather than ignored.[1]",
        "The label is deliberately provisional in a second way. Peptideins may include products of cellular stress or of translation that went wrong, as well as molecules with a function nobody has looked for yet. The gene annotation groups behind GENCODE, UniProtKB, HGNC, RefSeq and the Human Proteome Project agreed to classify such products as peptideins, with full guidelines in preparation.[1]",
        "TransCODE itself is a collaboration of more than 60 researchers at over 30 institutions, co-led by the Princess Maxima Center for Pediatric Oncology in Utrecht, the University of Michigan, EMBL's European Bioinformatics Institute and the Institute for Systems Biology in Seattle.[2][3] An independent commentary on the paper described the concept as a cautious way to expand the human proteome while preserving the distinction between translation, molecular detection and function.[7]"
      ]
    },
    {
      "title": "Genes, reading frames, and the ones that got skipped",
      "id": "open-reading-frames",
      "paragraphs": [
        "A protein-coding gene is a stretch of DNA whose sequence is copied into messenger RNA and read by ribosomes, three letters at a time, to build a chain of amino acids. Each triplet is a codon, and of the 64 possible codons, 61 specify an amino acid and three act as stop signals. An open reading frame is a stretch of sequence that runs without hitting one of those stop signals, and a long open reading frame is often part of a gene.[4]",
        "Reference catalogs list roughly 19,500 canonical human protein-coding genes, a figure that felt settled until evidence appeared for translation of thousands of reading frames outside them.[1] Those are the non-canonical open reading frames, or ncORFs: reading frames sitting upstream of a known coding sequence, overlapping one in a different frame, or on RNA molecules previously filed as non-coding.",
        "Two separate things kept them out. The first is the annotation rulebook. The Human Proteome Project asks for two distinct peptides of at least nine amino acids, covering at least 18 amino acids of the protein, before a protein counts as verified. Among the 7,264 reading frames in this study, 28.3% encode something shorter than 25 amino acids, so clearing an 18-amino-acid coverage bar is arithmetic as much as biology.[1]",
        "The second is detection. Standard proteomics chops proteins with trypsin, an enzyme that cuts at particular amino acids, and a very short chain may yield few usable fragments. When the consortium checked a hand-assembled set of 36 known human proteins under 50 amino acids, only two of them met the verification benchmark.[1] Size conventions for what counts as a peptide rather than a protein are covered in our [introduction to peptides](/what-are-peptides)."
      ]
    },
    {
      "title": "How you show a reading frame is really translated",
      "id": "evidence-ribo-seq-proteomics",
      "paragraphs": [
        "Three kinds of evidence do the work here, and each answers a slightly different question.",
        "Ribosome profiling, usually shortened to Ribo-seq, sequences the RNA fragments a ribosome physically shields while it is reading, which shows where on a transcript ribosomes are sitting. It establishes that a reading frame is being translated. It does not establish that a stable molecule survives afterward, which is why the other two methods matter.[1]",
        "Conventional proteomics digests the proteins in a sample, almost always with trypsin in these datasets, and identifies the fragments by mass spectrometry. Searching 3.5 billion spectra against the 7,264 reading frames returned 484 peptides mapping to 183 of them. Manual inspection then trimmed that: 30 of 42 reading frames with two unique supporting peptides survived scrutiny, and only 36 of 141 supported by a single peptide did.[1] Mass measurements alone leave real ambiguities, as our explainer on [identical peptide masses](/leucine-isoleucine-peptide-mass-spectrometry) describes.",
        "Immunopeptidomics takes a different route into the cell. HLA class I molecules sit on the surface of almost all cells carrying short fragments of proteins made inside, which is how the immune system inspects what a cell is building.[5] If a fragment of a microprotein turns up in that display, the molecule was made. In 240 million spectra from such datasets, the consortium found 3,116 peptides mapping to 1,785 of the 7,264 reading frames, or 24.6%, and 94.3% of those peptides came from HLA class I.[1]",
        "Ribosome profiling then backed most of them up. Of 691 inspected profiles, 88.7% validated, with a higher rate for reading frames reported in more than one published study than for those reported once.[1]",
        "Press accounts of the work, including the Princess Maxima Center's own announcement, describe more than 1,700 new proteins.[2][3] That figure is the 1,785 reading frames detected in immunopeptidomics data, which is not the same as 1,785 new protein-coding genes. The paper itself makes 121 initial peptidein annotations and nominates a much smaller group as genes."
      ]
    },
    {
      "title": "Microprotein, peptidein, protein",
      "id": "microprotein-vs-peptidein",
      "paragraphs": [
        "Microprotein is the physical description: a small polypeptide encoded by one of these non-canonical reading frames. The same molecules appear in the literature as small ORF-encoded peptides or micropeptides.[1]",
        "Peptidein is an annotation status rather than a size class. The criteria differ in what they demand. For annotation as a protein, detection has to meet Human Proteome Project standards in normal cells, and evidence of function is required. For annotation as a peptidein, detection in normal or in cancer cells may be enough.[1]",
        "The consortium sorts candidates into tiers by combining ribosome profiling, conventional proteomics and immunopeptidomics, assigning a provisional tier computationally and a final tier after someone inspects the underlying spectra and profiles by hand.[1]",
        "Some candidates do graduate. Twenty reading frames reached the top tier on first inspection and closer scrutiny reduced that to 15, of which GENCODE has so far annotated three as protein-coding genes. One of them, a 171-amino-acid reading frame overlapping PIDD1, is detected in non-malignant tissue as well as in cancer samples and cell lines.[1] A separate reading frame, sitting upstream of the GMCL1 gene, reached the same status by another route: a knockout phenotype, evolutionary constraint and immune presentation together, with no tryptic peptide evidence at all.[1]"
      ]
    },
    {
      "title": "How these differ from hormone peptides",
      "id": "difference-from-hormone-peptides",
      "paragraphs": [
        "Many familiar peptides are not encoded on their own. GLP-1 is cut out of a larger precursor protein, proglucagon, by processing enzymes, and the same precursor yields glucagon when a different enzyme does the cutting. We follow that process in [how the body makes peptide hormones](/how-body-makes-peptide-hormones-glp1-prohormone-convertases). The sequence of such a hormone lives inside another protein's reading frame.",
        "A peptidein has a reading frame of its own. The ribosome starts at its own start codon and stops at its own stop codon, which is precisely what makes the reading frame identifiable in the first place.",
        "There is an older precedent for a short reading frame hiding where nobody expected one. MOTS-c is a 16-amino-acid peptide encoded by a 51-base-pair short reading frame inside the mitochondrial 12S ribosomal RNA gene, reported in 2015, and its discovery followed an earlier mitochondrial example.[6] That one sits in the mitochondrial genome rather than among the nuclear reading frames cataloged by this consortium, and the evidence for what it does comes from cell and mouse experiments rather than human trials. Our [guide to MOTS-c](/mots-c-mitochondria-peptide-research) sets out what those studies do and do not establish."
      ]
    },
    {
      "title": "What the cancer and immune findings show, and what they do not",
      "id": "cancer-and-immune-findings",
      "paragraphs": [
        "To ask whether any of these molecules matter to a cell, the consortium ran CRISPR knockout screens covering more than 2,000 reading frames across eight human cell lines. Hits then had to clear several filters: adequate expression and translation in those cells, immune-presentation evidence, and a pooled meta-analysis of 25 screens. Fifty-one reading frames showed a pan-essential knockout signature, meaning cells across many lineages fared badly without them. Six of those also had the peptide evidence needed to qualify as candidate peptideins or protein-coding genes.[1]",
        "One of the six got a thorough workout. A 123-amino-acid reading frame on the OLMALINC transcript, an RNA long filed as non-coding, was knocked out in more than 485 cell lines and cost viability in 415 of them, about 85.6%. Putting the coding sequence back rescued cells after the whole transcript was silenced, which pins the effect on that reading frame rather than on the RNA around it, and knockout profiles pointed toward cell division and the DNA damage response.[1]",
        "It remains a peptidein even so, and the reason is instructive: every piece of evidence for it comes from transformed cell lines or cancer, with no demonstrated role in normal physiology.[1] That caveat applies broadly. About 66.9% of the spectra in the conventional proteomics build came from cancer tissue or cancer cell lines, which is one of the open questions the consortium lists for itself.[1]",
        "The immune angle is the one the releases lead with, because fragments of these molecules sit on cell surfaces where the immune system can see them, making them conceivable targets for cancer immunotherapy.[2][3] Both of those accounts come from institutions with a stake in the work. What the published evidence supports today is detection and display, not a treatment: several named peptideins are early research subjects, and nothing here has been tested as a therapy in people.[1]"
      ]
    },
    {
      "title": "What is still unknown",
      "id": "open-questions",
      "paragraphs": [
        "The consortium published its own list of unresolved questions, which is more useful than a confident summary would be.",
        "Whether verification standards written for ordinary proteins suit molecules too short to meet them. Whether immune presentation should count as evidence for annotating a gene. Whether detections confined to cancer samples should support annotation at all. What role evolutionary analysis should play, given that 30.4% of these reading frames show constraint on the reading frame itself while only 2.0% score for conservation of the amino acid sequence by a conventional measure. And whether machine learning should be allowed to classify the underlying spectra.[1]",
        "The paper also states four limitations of its own work: the sample-type problem above, a focus on one mode of mass spectrometry data collection, reliance on manual inspection that most laboratories cannot repeat at this scale, and caveats in the new evolutionary method.[1] Several authors declare consulting roles, advisory board seats or equity in biotechnology companies, which is disclosed in the paper.[1]",
        "What makes the catalog useful in the meantime is that it is public. The reading frames, peptides and spectra are available through PeptideAtlas, and the peptidein annotations are entering GENCODE and UniProt, so a researcher who sees one of these molecules turn up in an experiment can now find out what else is known about it.[1][3]",
        "What would change a peptidein's status is specific: evidence that the molecule does something in normal cells, not only in cancer cells or cell lines. Formal guidelines for weighing that evidence are being prepared. Until they arrive, the accurate statement is the one the term was invented to allow: thousands of small human molecules are now known to be made, and what they are for remains open.[1]"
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
      "url": "/how-body-makes-peptide-hormones-glp1-prohormone-convertases",
      "title": "How the body makes peptide hormones: the cuts that release GLP-1"
    },
    {
      "url": "/mots-c-mitochondria-peptide-research",
      "title": "MOTS-c: the peptide encoded in the mitochondrial genome"
    }
  ],
  "sources": [
    {
      "id": 1,
      "url": "https://www.nature.com/articles/s41586-026-10459-x",
      "title": "Deutsch and colleagues, Expanding the human proteome with microproteins and peptideins, Nature 654, 813-825 (2026)",
      "doi": "10.1038/s41586-026-10459-x"
    },
    {
      "id": 2,
      "url": "https://www.prinsesmaximacentrum.nl/en/news/thousands-of-previously-unknown-proteins-discovered",
      "title": "Princess Maxima Center for Pediatric Oncology, Thousands of previously unknown proteins discovered (6 May 2026)"
    },
    {
      "id": 3,
      "url": "https://www.embl.org/news/science-technology/scientists-uncover-thousands-of-new-proteins-in-dark-proteome/",
      "title": "EMBL, Scientists uncover thousands of new proteins in the dark proteome (2026)"
    },
    {
      "id": 4,
      "url": "https://www.genome.gov/genetics-glossary/Open-Reading-Frame",
      "title": "National Human Genome Research Institute, Open reading frame and codon definitions"
    },
    {
      "id": 5,
      "url": "https://medlineplus.gov/genetics/gene/hla-b/",
      "title": "MedlinePlus Genetics, HLA-B gene: how MHC class I proteins display peptides"
    },
    {
      "id": 6,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4350682/",
      "title": "Lee and colleagues, Cell Metabolism (2015): discovery of MOTS-c, a 16-amino-acid peptide encoded in the mitochondrial 12S rRNA gene (cell and mouse study)"
    },
    {
      "id": 7,
      "url": "https://pubmed.ncbi.nlm.nih.gov/42392898/",
      "title": "Pesce and Ventura, Peptideins: navigating the gray zone of the proteome, Trends in Biochemical Sciences (2026), abstract"
    }
  ]
};
