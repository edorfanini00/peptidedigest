import type { NewsroomStory } from "@/components/NewsroomArticle";

export const story: NewsroomStory = {
  "slug": "peptide-concentration-a280-a205-uv-absorbance",
  "title": "A280 or A205? How peptide structure guides a concentration measurement",
  "description": "A weak A280 signal can reflect a peptide’s sequence. Learn what A205 adds, how buffers affect the reading and why glutathione needs a structural check.",
  "date": "2026-12-12T08:33:00-05:00",
  "type": "Article",
  "category": "Laboratory methods",
  "image": "peptideUv20261212",
  "lead": "A weak absorbance reading at 280 nanometers can reflect a peptide’s chemistry rather than a low concentration. A280 depends mainly on tryptophan and tyrosine, with a smaller contribution from disulfide bonds. Measuring at 205 nanometers gives access to strong absorbance from the peptide backbone, but turning that signal into concentration still requires a suitable chemical model and a measurement that separates the peptide from its buffer.[14][4]",
  "notice": "This guide explains analytical measurements in laboratory research. The cited experiments do not test or validate IQON products.",
  "sections": [
    {
      "title": "Why A280 can be quiet",
      "id": "a280-sequence",
      "paragraphs": [
        "A spectrophotometer measures how much light a sample absorbs at a chosen wavelength. Converting that reading into concentration requires both the optical path length and an absorption coefficient, which describes how strongly the molecule absorbs that light. Changing the sequence can change the coefficient even when the amount of peptide stays the same.[14][4]",
        "At 280 nanometers, the aromatic amino acids tryptophan and tyrosine provide most of the useful protein signal. Cystine, formed by a disulfide bond between cysteines, contributes more weakly. A short peptide without the main absorbing groups can therefore be difficult to quantify at this wavelength. A low reading alone cannot distinguish little material from material that absorbs poorly there.[14][4]",
        "The widely used 1995 paper by C. Nick Pace and colleagues examined how protein absorption coefficients can be measured and predicted from sequence. Its analysis also showed why the chemical environment matters: the same absorbing group need not have exactly the same behavior in a folded protein and a different reference environment. A sequence-based coefficient is a model with assumptions, not a universal conversion for all peptides.[14]"
      ]
    },
    {
      "title": "What A205 adds",
      "id": "a205-backbone",
      "paragraphs": [
        "The peptide backbone absorbs strongly in the far ultraviolet. That makes 205 nanometers useful when the sequence offers little signal at 280 nanometers. Nicholas Anthis and G. Marius Clore investigated this approach in a 2013 Protein Science paper, asking whether sequence information could improve the conversion from A205 to concentration.[4]",
        "The backbone does not account for the entire A205 signal. Amino acid side chains also contribute, and their share changes with the sequence. The authors combined backbone and side-chain contributions instead of treating every protein as if it had the same absorbance per unit mass. That distinction is especially relevant when comparing a small peptide with a much larger protein.[4]",
        "A stronger signal creates an opportunity to measure material that A280 misses. It also means that other molecules absorbing in the same region become more consequential. The useful measurement is the peptide’s contribution to that signal, not simply the total absorbance displayed by the instrument.[4][6]"
      ]
    },
    {
      "title": "What the comparison actually tested",
      "id": "a205-study",
      "paragraphs": [
        "Anthis and Clore compared six proteins and two peptides. They measured one protein, calmodulin, both without bound calcium and in a calcium-loaded state. That accounts for the nine entries in their comparison: eight distinct molecules, with one measured in two states.[4]",
        "The sequence-based A205 method agreed more closely with the A280-derived reference concentrations for most of that small panel than the simpler alternatives did. It did not have the smallest error for every entry. The backbone coefficient was fitted using the same panel, and the reference concentrations themselves depended on A280 coefficients. Those comparisons support the method within the study’s conditions without establishing an exact answer for every peptide.[4]",
        "The authors then examined an N-terminal domain of calmodulin that lacks the groups needed for convenient A280 measurement. A separate binding experiment with a myosin light-chain kinase peptide gave a binding ratio close to the expected ratio when the A205 concentrations were used. This provided an additional check beyond comparing the two wavelengths on the original panel.[4]"
      ]
    },
    {
      "title": "Glutathione shows why structure matters",
      "id": "glutathione-structure",
      "paragraphs": [
        "Glutathione is a useful structural example because it contains glutamate, cysteine and glycine, with no tryptophan or tyrosine. The ChEBI chemical record identifies it as a tripeptide and specifies its unusual first linkage: glutamate connects to cysteine through its side-chain carboxyl group. This is the gamma-glutamyl bond, rather than the ordinary alpha-linked backbone connection.[7]",
        "The absence of tryptophan and tyrosine explains why the familiar A280 approach is a poor default for reduced glutathione. The unusual linkage also means an A205 conversion derived for ordinary peptide backbones should not be applied blindly. Establishing a suitable coefficient for the actual chemical form and measurement conditions is a separate analytical task. This is a structural inference from the ChEBI record and the UV methods, not a validation of glutathione by the 2013 comparison.[7][14][4]"
      ]
    },
    {
      "title": "The buffer and the instrument are part of the result",
      "id": "matrix-and-instrument",
      "paragraphs": [
        "At 205 nanometers, buffers and other components can absorb enough light to obscure the peptide. A matched blank accounts for the background from those components, but it cannot make a very small sample-minus-blank difference precise when measurement error is comparable to that difference. The sample and blank must also lie within the instrument’s useful absorbance range.[4][6]",
        "A Thermo Scientific application note describes several A205 calculations, including a fixed mass-based conversion and a method using the A205/A280 ratio. It also describes using a sequence-specific coefficient. These can return different concentrations from the same absorbance because they make different assumptions about the molecule. The note is manufacturer guidance about the measurement method.[6]",
        "Deep-ultraviolet measurements also depend on instrument performance, including stray light and the usable measurement range. Choosing a shorter wavelength therefore involves more than finding a larger number on the display. The background and the conversion model have to remain appropriate for that measurement.[4][6]"
      ]
    },
    {
      "title": "A concentration value that can be interpreted",
      "id": "interpreting-concentration",
      "paragraphs": [
        "An interpretable UV concentration result identifies the wavelength, optical path and coefficient used, together with the sample background and the chemical form being measured. That information explains why two reported concentrations may differ even when both came from absorbance measurements. A280 can work well when the sequence supplies the relevant absorbing groups; A205 extends the possibilities when the backbone gives a more useful signal.[14][4][6]",
        "Concentration is also a different question from the [peptide content and purity reported by other assays](/peptide-content-vs-purity-measurement). A UV measurement estimates quantity under its model; it does not identify everything in a mixture or establish supplier quality. Our [guide to reading a peptide certificate of analysis](/how-to-read-peptide-coa) explains how to keep those separate measurements in view.",
        "The useful next step after a weak A280 reading is to examine the peptide’s structure and the sample background. Those details explain whether another wavelength can provide a more informative measurement, and what needs to accompany the resulting concentration for another researcher to understand it.[14][4][6]"
      ]
    }
  ],
  "faqs": [],
  "sources": [
    {
      "id": 14,
      "url": "https://www.utsouthwestern.edu/research/core-facilities/structural-biology/assets/pace.pdf",
      "title": "Pace et al. (1995), How to measure and predict the molar absorption coefficient of a protein: full paper"
    },
    {
      "id": 4,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3690723",
      "title": "Anthis and Clore, 2013: Sequence-specific determination of protein and peptide concentrations by absorbance at 205 nm"
    },
    {
      "id": 7,
      "url": "https://www.ebi.ac.uk/chebi/CHEBI:16856",
      "title": "ChEBI:16856 glutathione, modified 11 September 2023"
    },
    {
      "id": 6,
      "url": "https://documents.thermofisher.com/TFS-Assets/MSD/Application-Notes/AN52774-quantify-protein-peptide-preparations-205-nm.pdf",
      "title": "Thermo Fisher application note AN52774, September 2024"
    }
  ],
  "related": [
    {
      "url": "/peptide-content-vs-purity-measurement",
      "title": "How peptide content differs from purity"
    },
    {
      "url": "/how-to-read-peptide-coa",
      "title": "How to read a peptide certificate of analysis"
    }
  ]
};
