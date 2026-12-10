import type { NewsroomStory } from "@/components/NewsroomArticle";

export const story: NewsroomStory = {
  "date": "2026-12-10T08:30:00-05:00",
  "faqs": [],
  "notice": "An explanation of molecular biology and laboratory experiments.",
  "slug": "cis-trans-peptide-bond-proline",
  "title": "Cis vs trans peptide bonds: why proline changes the balance",
  "description": "Most peptide bonds favor trans geometry. Proline makes cis more competitive at the bond before it, with consequences for protein folding and switching rates.",
  "type": "Article",
  "category": "Peptide chemistry",
  "image": "prolineNmr20261210",
  "lead": "Most peptide bonds favor trans geometry because it gives neighboring parts of the chain more room. Proline's ring makes the crowding in cis and trans more similar, so cis becomes more competitive at the bond immediately before proline. Switching that bond can affect both a protein's shape and the time it takes to fold.[1][2]",
  "sections": [
    {
      "title": "What cis and trans describe",
      "id": "cis-trans-geometry",
      "paragraphs": [
        "A peptide bond joins neighboring amino acids through a carbonyl carbon and a nitrogen. To describe its geometry, chemists compare the alpha carbons on either side of that bond. An alpha carbon is the central carbon of an amino acid, where its side chain attaches. In cis, those two alpha carbons sit on the same side of the peptide bond; in trans, they sit on opposite sides.[1]",
        "The peptide bond has partial double-bond character, which restricts rotation. A switch between cis and trans must cross an energy barrier, so it is slower than a freely rotating bond would suggest. Each arrangement can persist long enough to affect how the surrounding chain folds.[1]",
        "This is a different question from [D and L amino acid chirality](/d-vs-l-amino-acids-peptide-signaling), which describes a configuration at an amino acid center. It also differs from [disulfide connectivity](/peptide-disulfide-bond-isomers-same-mass), the pattern of sulfur bridges between cysteines. A cis-to-trans switch rearranges a peptide bond without changing the amino acid sequence.[1]"
      ]
    },
    {
      "title": "Why the bond before proline is unusual",
      "id": "why-proline",
      "paragraphs": [
        "For most amino acids, the trans arrangement reduces steric crowding: atoms on neighboring residues have more room. Proline is unusual because its side chain loops back to the backbone nitrogen, forming a ring. That ring changes which groups approach each other around the peptide bond.[1]",
        "The consequence is a smaller crowding difference between cis and trans. Trans often remains favored, but cis is less strongly penalized than it is at most other peptide bonds. When a paper discusses proline isomerization, it generally means the bond joining the preceding amino acid to proline, often written X-Pro.[1]",
        "A proline-containing sequence therefore needs more information than a single textbook cis percentage. Neighboring amino acids, the larger fold and the surrounding conditions affect the balance. The ring makes cis more competitive, while those other features determine the population in a particular sample.[1][2]"
      ]
    },
    {
      "title": "How fast a bond switches is a separate question",
      "id": "rates-and-equilibrium",
      "paragraphs": [
        "Two measurements are easy to confuse. The cis-to-trans ratio at equilibrium describes the relative populations once they settle under fixed conditions. A switching rate describes how quickly molecules move between the arrangements. A sample can strongly favor trans yet take time to reach that balance.[1]",
        "An enzyme called a peptidyl-prolyl isomerase accelerates switching at these bonds. By lowering the activation barrier, it speeds the approach to equilibrium without changing the equilibrium constant under fixed conditions. Changing the protein structure or its environment, however, can alter the preferred balance itself.[1]",
        "During folding, the chain may need a particular peptide bond geometry to finish its structure. Starting in the other arrangement can delay that final step even while other regions fold. This gives researchers two linked changes to follow: the proline bond switch and the formation of the larger structure.[1][2]"
      ]
    },
    {
      "title": "Ubiquitin shows that different prolines behave differently",
      "id": "ubiquitin-example",
      "paragraphs": [
        "A 2024 NMR study followed that problem in a pressure-sensitive version of ubiquitin, a small protein, with a mutation called L50A. Nuclear magnetic resonance, or NMR, detects signals from atomic nuclei that report on their molecular surroundings. Changes in pressure let the researchers follow unfolding and refolding while distinguishing the bonds before individual prolines.[2]",
        "The three prolines at positions 19, 37 and 38 behaved differently. A cis bond before proline 19 left part of the chain unfolded while another region showed evidence of partial folding. The observations for proline 37 supported a substantially folded intermediate before the final switch. Proline 38 switched more quickly under folding conditions than in the pressure-denatured state.[2]",
        "Folding and isomerization can influence each other. A proline bond can delay completion of a fold, while contacts in the emerging fold can alter the rate of the bond switch. The L50A ubiquitin experiments reveal that relationship under the tested pressure and temperature conditions, with different behavior at different prolines.[2]"
      ]
    },
    {
      "title": "Pin1 can use one site to reach another",
      "id": "pin1-tethering",
      "paragraphs": [
        "A 2025 study of the isomerase Pin1 adds another reason to consider a protein beyond a short sequence. The researchers examined the AF-1 domain, a functional region of the human regulatory protein PPARγ. Adding a phosphate group at serine 112, a modification called phosphorylation, created a strong docking site near proline 113 for one part of Pin1.[3]",
        "That attachment held Pin1 near its target. Pin1's catalytic region could then accelerate switching at another bond in the same protein region, between tryptophan 39 and proline 40. The experiment separates the site that anchors the enzyme from the bond it rearranges.[3]",
        "NMR measurements, protein mutations and cellular gene-expression experiments supported that mechanism. The finding explains why measurements on a short isolated peptide may miss behavior that depends on attachment elsewhere in a larger protein. It remains a mechanism studied in biochemical and cell models.[3]"
      ]
    },
    {
      "title": "Reading a cis-trans result in context",
      "id": "interpreting-results",
      "paragraphs": [
        "When a study reports cis and trans forms, first identify the bond and sequence. Then distinguish a population measurement from a switching rate and ask what larger structure was present. A short peptide, a pressure-unfolded protein and a tethered enzyme complex answer different versions of the question.[1][2][3]",
        "The underlying evidence spans a 2023 chemistry review and experiments published in 2024 and 2025. The review received NIH funding and declared no conflicts of interest. The ubiquitin study received NIDDK intramural support and declared no competing financial interests or personal relationships.[1][2]",
        "The Pin1 work received NIDDK research grants, with NIH, NSF and Vanderbilt support for NMR instrumentation. Its authors declared no competing interest.[3]",
        "The bond before proline is a small part of a chain, yet its geometry can affect the progress of an entire fold. Ubiquitin shows that the fold can influence the switch in return; Pin1 shows how an enzyme can reach that switch from a separate docking site. Measuring geometry, populations and rates together makes those relationships visible. Our guide to [peptide NMR measurements](/peptide-nmr-structure-spectra-ensembles) explains how spectra distinguish molecular states.[1][2][3]"
      ]
    }
  ],
  "related": [
    {
      "url": "/d-vs-l-amino-acids-peptide-signaling",
      "title": "How D and L amino acids differ"
    },
    {
      "url": "/peptide-nmr-structure-spectra-ensembles",
      "title": "What peptide NMR can reveal"
    }
  ],
  "sources": [
    {
      "id": 1,
      "url": "https://www.mdpi.com/2079-7737/12/7/1008",
      "title": "Deepti Gurung et al., Proline Isomerization: From the Chemistry and Biology to Therapeutic Opportunities (2023)",
      "doi": "10.3390/biology12071008"
    },
    {
      "id": 2,
      "url": "https://spin.niddk.nih.gov/bax-apps/lit/508/476.pdf",
      "title": "Elahe Masoumzadeh et al., Proline Peptide Bond Isomerization in Ubiquitin Under Folding and Denaturing Conditions by Pressure-Jump NMR (2024)",
      "doi": "10.1016/j.jmb.2024.168587"
    },
    {
      "id": 3,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12130881/",
      "title": "Christopher C. Williams et al., A tethering mechanism underlies Pin1-catalyzed proline cis–trans isomerization at a noncanonical site (2025)",
      "doi": "10.1073/pnas.2414606122"
    }
  ]
};
