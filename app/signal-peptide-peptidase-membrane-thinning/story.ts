import type { NewsroomStory } from "@/components/NewsroomArticle";

export const story: NewsroomStory = {
  "date": "2026-12-10T08:30:00-05:00",
  "faqs": [],
  "notice": "An explanation of molecular biology and laboratory experiments.",
  "slug": "signal-peptide-peptidase-membrane-thinning",
  "title": "How signal peptide peptidase reshapes a membrane to select its targets",
  "description": "Signal peptidase makes the first cut. New human SPP structures show how membrane thinning and a moving latch position the remaining signal peptide for cleavage.",
  "type": "NewsArticle",
  "category": "Structural biology",
  "image": "sppGrid20261210",
  "lead": "Signal peptidase cuts a targeting signal from a newly made protein. Signal peptide peptidase, or SPP, then cuts within the signal fragment left in the membrane. Human SPP structures published December 8 in Nature Communications show how the enzyme locally thins that membrane and moves a latch to position its target for the second cut.[1][2]",
  "sections": [
    {
      "title": "Two enzymes, two different cuts",
      "id": "two-cuts",
      "paragraphs": [
        "A signal peptide is a short stretch of a growing protein that directs it toward the endoplasmic reticulum, or ER, the membrane network where many secreted and membrane proteins begin their assembly. That signal can form a helix spanning the membrane. Once the protein is inserted, the signal peptidase complex, abbreviated SPC, usually separates the signal from the rest of the chain.[1][2]",
        "The remaining signal fragment is still embedded in the membrane. SPP cuts inside that fragment, helping clear the leftover piece. The extra word in signal peptide peptidase marks a different job: its target is the membrane remnant produced by the earlier cut.[1]",
        "A separate SPC study, first published in May, showed how that first enzyme recognizes a signal peptide at a locally thinned region of membrane. Its cutting site faces the ER interior. The December SPP structures extend the explanation to the later cut within the membrane itself.[1][2]"
      ]
    },
    {
      "title": "A pair of enzymes changes the membrane around it",
      "id": "membrane-shape",
      "paragraphs": [
        "The new structures show human SPP as a homodimer: two copies of the same protein joined together. Each copy contains a catalytic site, the region where cutting occurs. A surface near the middle of the pair contacts the membrane in a way that locally thins and curves it.[1]",
        "That deformation helps explain how a membrane-spanning helix can reach SPP's cutting site. Molecular simulations showed local thinning near the enzyme, while the bound structure revealed the tilted path of the target. Together, they connect the membrane around SPP with the geometry of cleavage.[1]",
        "The team used cryogenic electron microscopy, or cryoEM, which combines images of frozen particles to reconstruct molecular structure. Purified human SPP was held in detergent for the structural work; simulations explored its behavior in lipid membranes. These complementary approaches show the enzyme architecture and test how it could interact with its surroundings.[1]"
      ]
    },
    {
      "title": "Binding is only the first part of the job",
      "id": "latch-and-cutting",
      "paragraphs": [
        "To see a target in place, the researchers used an inactive SPP variant and a signal peptide from HIV gp160, a viral envelope protein precursor. A small latch region shifted as the signal peptide engaged the enzyme. The target tilted, partly unwound from its helix and formed an extended segment called a beta strand near the catalytic site.[1]",
        "One mutation separated binding from cutting. Replacing the amino acid leucine at position 86 with alanine, the L86A change, left SPP able to bind the signal peptide but unable to process it in the cell assay. It also impaired degradation of an engineered CYP51A1 membrane fragment whose clearance depends on SPP cleavage.[1]",
        "This target, or substrate, could reach SPP without being cut. The latch therefore does more than participate in binding: it helps position the chain for cleavage. The mutation connects a movement seen in the structures with a loss of enzyme function.[1]"
      ]
    },
    {
      "title": "Why some protein ends may fit and others may not",
      "id": "target-selection",
      "paragraphs": [
        "The bound signal peptide follows a route with limited room around it. When the researchers compared that route with models of larger targets, folded domains on the ER interior side or extra membrane-spanning helices could clash with the enzyme. This suggests a physical filter that favors accessible protein ends.[1]",
        "The proposed filter is not a universal size rule. A folded domain is a compact region of a protein, but a flexible segment connecting it to the membrane may let it move clear of the enzyme. Tests of more substrates will be needed to establish which proteins follow the predicted pattern.[1]"
      ]
    },
    {
      "title": "What the experiments connect",
      "id": "experimental-context",
      "paragraphs": [
        "The study links structures and simulations with experiments in engineered HEK293 human cells. Tests of the gp160 signal peptide and a CYP51A1 membrane fragment asked whether changes to SPP altered processing. Together, these observations connect the shape of the enzyme with activity in specific laboratory models.[1]",
        "The peer-reviewed accepted manuscript appeared on December 8, 2026. The work received support from ALSAC, the NIH intramural research program and the Wellcome Trust, and the authors declared no competing interests. St. Jude, a participating institution, also described the findings that day.[1][3]",
        "These experiments connect two decisions in protein processing: whether a membrane fragment can enter SPP and whether it reaches a position where SPP can cut it. The L86A mutant shows why those decisions cannot be collapsed into binding alone. Studying additional natural targets can now test how membrane shape and the latch work together across different protein ends.[1]"
      ]
    }
  ],
  "related": [
    {
      "url": "/what-are-peptides",
      "title": "What peptide bonds connect"
    },
    {
      "url": "/how-body-makes-peptide-hormones-glp1-prohormone-convertases",
      "title": "How other processing enzymes release peptide hormones"
    }
  ],
  "sources": [
    {
      "id": 1,
      "url": "https://www.nature.com/articles/s41467-026-80313-1_reference.pdf",
      "title": "Owain J. Bryant et al., Dimeric architecture and membrane thinning govern substrate recognition by human signal peptide peptidase (accepted manuscript, 2026)",
      "doi": "10.1038/s41467-026-80313-1"
    },
    {
      "id": 2,
      "url": "https://www.nature.com/articles/s41467-026-73423-3",
      "title": "A. Manuel Liaci et al., Structural basis of signal peptide recognition by the signal peptidase complex (2026)",
      "doi": "10.1038/s41467-026-73423-3"
    },
    {
      "id": 3,
      "url": "https://www.stjude.org/research/progress/progress-pulse/2026/peptide-cleaving-protein-remodels-membrane-to-pick-its-target-.html",
      "title": "St. Jude, Peptide-cleaving protein remodels membrane to pick its target (December 8, 2026)"
    }
  ]
};
