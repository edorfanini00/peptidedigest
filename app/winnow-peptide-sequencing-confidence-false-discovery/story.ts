import type { NewsroomStory } from "@/components/NewsroomArticle";

export const story: NewsroomStory = {
  "slug": "winnow-peptide-sequencing-confidence-false-discovery",
  "title": "Winnow gives peptide sequencing scores a clearer meaning",
  "description": "A new peer-reviewed Winnow study shows how calibrated peptide sequencing scores can estimate errors in a discovery list, and where those estimates need care.",
  "date": "2026-12-12T08:33:00-05:00",
  "type": "NewsArticle",
  "category": "Proteomics",
  "image": "winnowAnalysis20261212",
  "lead": "Winnow adds an error estimate to a difficult step in peptide discovery: deciding which sequences inferred from mass spectra are convincing enough to keep. In a study published December 11 in Nature Communications, its authors report that calibrating the scores recovered more correct peptide matches at a chosen false discovery rate in several tests. The gains depended on how closely the new data resembled the data used to train the calibrator.[1][13]",
  "notice": "This study reanalyzed mass spectrometry data. It evaluates sequence assignments, not patients or the biological effects of the peptides.",
  "sections": [
    {
      "title": "Giving a sequence score a meaning",
      "id": "sequence-score",
      "paragraphs": [
        "A tandem mass spectrum records the fragments produced when a peptide breaks apart inside an instrument. De novo sequencing software tries to reconstruct the amino acid order from those fragments, without choosing its answer from a sequence database during that prediction step. It can therefore propose sequences that a conventional database search would miss.[13]",
        "The software also gives its proposed sequence a score. A high score can rank a candidate above its competitors without telling a researcher the probability that it is correct. Winnow learns a relationship between the scores, other evidence in the experiment and known examples of correct or incorrect assignments. Its output is intended to make that confidence interpretable.[13]",
        "The December 11 paper brings peer-reviewed evidence to a tool the developers had already described publicly in November 2025. It examines both the gains from calibration and the experiments where confidence estimates become less reliable.[1][9][13]"
      ]
    },
    {
      "title": "What Winnow adds to the prediction",
      "id": "calibrating-confidence",
      "paragraphs": [
        "Winnow examines each peptide-spectrum match, or PSM: one proposed peptide assigned to one spectrum. Alongside the original score, it considers uncertainty at individual amino acid positions and how clearly the leading sequence beats the next candidate. It also uses experimental clues, including the agreement between observed and predicted fragment signals and the fit between a sequence and its retention time in the separation.[13]",
        "A neural network combines those features into an estimated probability that the match is correct. The team trained its general calibrator for InstaNovo using nine source datasets, then evaluated it on held-out data. The framework was also tested with separately trained calibrators for Casanovo and π-PrimeNovo. A calibrator trained for one sequencing engine is not automatically interchangeable with another.[13]",
        "Database search results supplied reference assignments for training and evaluation. The later error estimator can operate without a decoy database or labels for every new spectrum, but that does not make the whole development process independent of database evidence.[13]"
      ]
    },
    {
      "title": "PEP, FDR and q-values answer different questions",
      "id": "error-metrics",
      "paragraphs": [
        "The posterior error probability, usually shortened to PEP, concerns an individual match. It estimates the probability that this particular peptide assignment is wrong, given the evidence available to the model. The false discovery rate, or FDR, instead concerns a collection of accepted matches: the expected fraction of that collection that is wrong.[2][13]",
        "A q-value connects a match to those collections. It is the smallest estimated FDR threshold at which that match would be included. A list selected at 1% FDR therefore does not give every member a 1% individual error probability. Some matches can be more secure than others while contributing to the same accepted list.[2]",
        "Winnow estimates a list's error rate from the calibrated probabilities of its members. If those probabilities faithfully describe the new experiment, averaging the estimated errors gives a useful way to choose a cutoff. Calibration is what makes that calculation meaningful; arithmetic alone cannot repair probabilities that are too confident.[13]"
      ]
    },
    {
      "title": "What improved in the study",
      "id": "study-results",
      "paragraphs": [
        "In held-out HeLa data, the calibrated scores recovered more correct matches at the same FDR thresholds than the raw sequencing scores. That means a researcher could retain more of the correct assignments at a given tolerance for errors. Other tests examined whether predicted confidence agreed with observed correctness on data the calibrator had not seen.[13]",
        "The authors tested a general model on data from the worm C. elegans, the plant Arabidopsis and peptides presented by HLA class I immune molecules. Results supported the value of calibration, but the improvement in ranking was not uniform across every evaluation. In particular, the pattern on the full set of spectra could differ from the pattern on the subset that database searches had labeled.[13]",
        "Those evaluations also have imperfect reference answers. For otherwise unlabeled spectra, a proposed sequence appearing in a reference proteome served as a proxy for correctness. A real new peptide may be absent from that reference, while finding a sequence there cannot by itself prove it generated a particular spectrum.[13]"
      ]
    },
    {
      "title": "Where a new experiment changes the odds",
      "id": "unfamiliar-data",
      "paragraphs": [
        "A very strict cutoff can leave little to analyze. In the C. elegans test, a 1% FDR target could yield an empty or nearly empty accepted set because even the best calibrated scores did not support that threshold. Reporting few matches under those conditions is consistent with the uncertainty estimate.[13]",
        "A larger challenge appeared when the experiment changed the fragment patterns. For EThcD data, which combine electron-transfer and collision-based fragmentation, important ion types differed from those used to train the underlying sequence and fragment-intensity models. Calibration was poorer. The paper also describes overconfidence on Astral instrument data and difficulties with HLA class II peptides.[13]",
        "This gives researchers a concrete reason to check calibration on data resembling their own sample and acquisition method. The software includes diagnostic functions and options to train or adapt a calibrator. Those checks matter before treating an FDR threshold as reliable on an unfamiliar experiment.[3][13]"
      ]
    },
    {
      "title": "A stronger starting point for discovery",
      "id": "discovery-next",
      "paragraphs": [
        "The Novo Nordisk Foundation, the Independent Research Fund Denmark and a Technical University of Denmark strategic initiative supported the work. Six authors disclose employment at InstaDeep. Konstantinos Kalogeropoulos and Timothy Jenkins disclose that they co-founded Seqora ApS.[13]",
        "For a researcher sorting through candidate sequences, Winnow offers a useful advance: confidence can be checked against error rates, and a discovery list can carry an explicit estimate of its uncertainty. A promising new sequence still needs evidence suited to the biological claim being made. This paper tests the assignment of spectra to sequences, not what those peptides do in a cell or organism.[13]",
        "Sequence interpretation also depends on what an instrument can distinguish. Our guide to [leucine and isoleucine in mass spectrometry](/leucine-isoleucine-peptide-mass-spectrometry) explains one chemical ambiguity that a confidence score must be interpreted alongside. Together, the physical evidence and a calibrated error estimate give a researcher a clearer basis for choosing what to investigate next."
      ]
    }
  ],
  "faqs": [],
  "sources": [
    {
      "id": 1,
      "url": "https://www.nature.com/articles/s41467-026-80056-z",
      "title": "Winnow, Nature Communications, 11 December 2026"
    },
    {
      "id": 13,
      "url": "https://www.nature.com/articles/s41467-026-80056-z_reference.pdf",
      "title": "De novo peptide sequencing rescoring and FDR estimation with Winnow: accepted manuscript"
    },
    {
      "id": 9,
      "url": "https://instadeepai.github.io/InstaNovo/blog/calibrated-confidence-and-fdr-control-for-de-novo-sequencing",
      "title": "InstaDeep developer explanation, November 4 2025"
    },
    {
      "id": 2,
      "url": "https://noble.gs.washington.edu/papers/kall2008posterior.pdf",
      "title": "Käll et al., Posterior error probabilities and false discovery rates: two sides of the same coin"
    },
    {
      "id": 3,
      "url": "https://raw.githubusercontent.com/instadeepai/winnow/main/README.md",
      "title": "Winnow software README"
    }
  ],
  "related": [
    {
      "url": "/leucine-isoleucine-peptide-mass-spectrometry",
      "title": "Why leucine and isoleucine are difficult to distinguish by mass"
    },
    {
      "url": "/rapid-peptide-mapping-antibodies-direct-infusion",
      "title": "What rapid peptide mapping can show about an antibody"
    }
  ]
};
