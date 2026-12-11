import type { NewsroomStory } from "@/components/NewsroomArticle";

export const story: NewsroomStory = {
  "date": "2026-12-11T08:40:00-05:00",
  "faqs": [],
  "notice": "An explanation of pharmaceutical drug delivery science for approved and investigational medicines. It is not guidance on taking any medicine or other product.",
  "slug": "why-peptide-drugs-injected-not-oral",
  "title": "Why most peptide drugs are injected, and how a few work as pills",
  "description": "Digestive enzymes and the gut wall stop most swallowed peptides, so most peptide medicines are injected. How oral semaglutide and other exceptions get through.",
  "type": "Article",
  "category": "Research explained",
  "image": "oralPeptideDissolution20261211",
  "lead": "Most peptide medicines are injected because the digestive system breaks a swallowed peptide down much as it digests protein in food, and the gut lining lets very little of what survives into the blood. For peptide and protein drugs, typical oral bioavailability, the share of a swallowed dose that reaches the circulation, is below 1%. A few approved medicines get through anyway, and the way they do it shows how much engineering a peptide pill takes.[1]",
  "sections": [
    {
      "title": "Digestion starts in the stomach",
      "id": "stomach-enzymes",
      "paragraphs": [
        "A peptide is a short chain of amino acids, the same building blocks found in dietary protein, and the digestive tract is built to take such chains apart. In the stomach, where the acidity sits around pH 1 to 2, peptides tend to unfold and lose their working shape while enzymes called proteases begin cutting them.[1]",
        "Pepsin, the main stomach protease, works best at about pH 2 to 3 and becomes inactive above pH 5. In the small intestine, pancreatic enzymes such as trypsin and chymotrypsin take over at higher pH. Enzymes on the intestinal lining and from gut bacteria add still more ways to cut a chain, so a peptide that survives one stage meets the next.[1]",
        "Food, illness and differences in diet all shift these conditions, which means the same swallowed drug can meet a different chemical environment in different people. Formulation scientists have to design around that variability as well as around the enzymes themselves.[1]"
      ]
    },
    {
      "title": "Surviving digestion is only half the problem",
      "id": "gut-wall",
      "paragraphs": [
        "An intact peptide still has to cross the intestinal wall. First comes a layer of mucus, a gel the gut constantly secretes and sheds, which slows large molecules on their way to the surface. Beneath it lies a single layer of epithelial cells, sealed to one another by protein complexes called tight junctions.[1]",
        "Small drug molecules, roughly under 500 daltons (a unit of molecular mass), can generally pass through cell membranes by simple diffusion. Peptide drugs are larger, and permeability falls off sharply above about 1,000 daltons. They are also hydrophilic, meaning they prefer water to the fatty interior of a cell membrane. The gaps between cells offer little help: they are roughly 0.3 to 1 nanometer wide and make up less than 1% of the intestinal surface.[1]",
        "Together these barriers explain the headline number. Peptide and protein drugs typically reach the bloodstream at under 1% of a swallowed dose, and sometimes under 0.1%. An injection sidesteps the digestive tract altogether.[1]"
      ]
    },
    {
      "title": "Why injection became the default",
      "id": "why-injection",
      "paragraphs": [
        "For most peptide medicines, injection is the practical way to get enough intact drug into the circulation. It has costs. Injections are invasive and burdensome, especially in long-term treatment, where the need for repeated shots is associated with poorer adherence. That burden is why a noninvasive route for peptide drugs has become a focus of pharmaceutical research.[1]",
        "Injection does not solve every delivery problem. Many peptides are cleared from the blood quickly, so chemists also modify them to last longer once inside the body. Our explainer on [albumin binding and peptide half-life](/albumin-binding-peptide-half-life) covers that separate challenge.[1]"
      ]
    },
    {
      "title": "How oral semaglutide gets through",
      "id": "oral-semaglutide",
      "paragraphs": [
        "Oral semaglutide, sold as Rybelsus, shows what one working solution looks like. The tablet combines semaglutide, a peptide that activates the GLP-1 receptor, with an absorption enhancer called SNAC, or salcaprozate sodium. In clinical and dog studies published in 2018, Novo Nordisk scientists found that the peptide is absorbed in the stomach, unlike most small-molecule drugs, which are absorbed in the intestine. Absorption was confined to a small area next to the tablet's surface and required SNAC in the formulation.[2][3]",
        "SNAC acts locally and briefly. It buffers the immediate surroundings of the dissolving tablet, which protects semaglutide from enzymatic breakdown, and it enhances absorption only transiently. The peptide passes through the stomach lining cells themselves, a transcellular route, and the researchers found no evidence of an effect on tight junctions. The mechanism also proved specific to this compound, so SNAC is not a universal key for other peptides.[2]",
        "Even with that design, little of the drug arrives. The European Medicines Agency's product information estimates oral semaglutide's bioavailability at about 1 to 2%, with very high variation between people, and notes that 2 to 4% of patients will not have any exposure. Food and large volumes of water reduce absorption, which is why the label sets strict conditions around how the tablet is taken.[3]",
        "Two properties make such a small fraction workable. Semaglutide is potent enough that a small absorbed amount can still have a clinical effect, and its elimination half-life of about one week smooths out day-to-day differences in absorption. That is one reason the approach does not transfer automatically to other peptides.[1][3]"
      ]
    },
    {
      "title": "Other approved routes around the barrier",
      "id": "other-oral-peptides",
      "paragraphs": [
        "Octreotide, a synthetic analog of the hormone somatostatin, reached an oral capsule by a different path. Mycapssa, approved by the FDA in June 2020, suspends octreotide in an oily mixture with sodium caprylate, a permeation enhancer that temporarily opens the tight junctions between intestinal cells, inside a coated capsule.[1]",
        "The cost shows in the numbers. Its oral bioavailability is about 0.7%, so the capsule has to carry far more octreotide than the injected form. Clinical trials still showed it worked, and for many people with acromegaly, a disorder of excess growth hormone, the capsule is preferable to monthly depot injections.[1]",
        "Older medicines show the same pattern. Oral desmopressin, introduced as a tablet in 1995, carries two chemical changes that make it more stable, yet its oral bioavailability is only about 0.1%. Cyclosporine, a cyclic peptide used to prevent organ transplant rejection, is unusually fat-soluble and is given in formulations that form very fine emulsions in the gut, which help it cross the intestinal lining.[1]",
        "Some oral peptides avoid the absorption problem because they act inside the gut. Linaclotide and the antibiotic vancomycin work locally in the digestive tract, so they do not need to reach the bloodstream in large amounts.[1]"
      ]
    },
    {
      "title": "What researchers are working on",
      "id": "research-strategies",
      "paragraphs": [
        "A 2025 review of the field groups current strategies by the barrier they target. Enteric coatings and pH modifiers protect against acid and pepsin, and enzyme inhibitors slow proteases. Absorption enhancers, including surfactants, fatty acids, bile salts and calcium-binding chelators, loosen tight junctions or make membranes easier to cross. Some carriers are designed to slip through mucus, while others stick to it and release their cargo close to the gut wall.[1]",
        "Chemists also change the peptide itself. Attaching fatty chains (lipidation), closing the chain into a ring (cyclization) and adding polyethylene glycol (PEGylation) can improve stability and, in some cases, membrane permeability. Those are separate tests, though: our report on [cyclic peptides](/cyclic-peptides-stability-cell-permeability) shows how a ring that resists enzymes can still fail to enter cells.[1]",
        "Engineers have gone further. MIT and Novo Nordisk developed a swallowable, self-orienting capsule that settles against the stomach wall and pushes insulin into it with tiny drug-loaded posts, the first study to show this kind of gastric delivery could reach the systemic circulation. Early versions held little drug and reached 10% bioavailability or less, but in pigs a redesigned version that injects liquid into the stomach wall reached drug levels comparable to injection under the skin, with up to 80% bioavailability.[1]",
        "Another approach avoids the peptide problem entirely. [Orforglipron](/is-orforglipron-a-peptide-glp1-pill-attain-osa), developed as LY3502970, activates the same GLP-1 receptor as semaglutide but is an orally active nonpeptide molecule, so digestive proteases and peptide size limits do not apply to it in the same way.[4][5]",
        "Oral peptide delivery remains hard, and only a handful of the many systems studied have advanced far in development. Each approved pill still shows a barrier that chemistry and formulation can get around. For any new oral peptide, the telling questions are how much reaches the blood, how consistent that is from person to person and whether the molecule is potent enough for a small fraction to matter. Those answers belong to a specific medicine and formulation tested in clinical studies; they do not carry over to any other peptide product.[1][3]"
      ]
    }
  ],
  "related": [
    {
      "url": "/is-orforglipron-a-peptide-glp1-pill-attain-osa",
      "title": "How a nonpeptide GLP-1 pill differs from oral semaglutide"
    },
    {
      "url": "/cyclic-peptides-stability-cell-permeability",
      "title": "Why a peptide ring can resist enzymes but not enter cells"
    },
    {
      "url": "/asc36o-oral-amylin-phase-1-human-absorption",
      "title": "Why human absorption data matter for an oral amylin peptide"
    }
  ],
  "sources": [
    {
      "id": 1,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12030352/",
      "title": "Kshitis Chandra Baral and Ki Young Choi, Barriers and Strategies for Oral Peptide and Protein Therapeutics Delivery: Update on Clinical Advances, Pharmaceutics (2025)",
      "doi": "10.3390/pharmaceutics17040397"
    },
    {
      "id": 2,
      "url": "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=30429357&retmode=xml",
      "title": "Stephen T. Buckley et al., Transcellular stomach absorption of a derivatized glucagon-like peptide-1 receptor agonist, Science Translational Medicine (2018), PubMed record",
      "doi": "10.1126/scitranslmed.aar7047"
    },
    {
      "id": 3,
      "url": "https://www.ema.europa.eu/en/documents/product-information/rybelsus-epar-product-information_en.pdf",
      "title": "European Medicines Agency, Rybelsus (oral semaglutide) product information"
    },
    {
      "id": 4,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7703558/",
      "title": "Takahiro Kawai et al., Structural basis for GLP-1 receptor activation by LY3502970, an orally active nonpeptide agonist, PNAS (2020)",
      "doi": "10.1073/pnas.2014879117"
    },
    {
      "id": 5,
      "url": "https://clinicaltrials.gov/study/NCT06649045",
      "title": "ClinicalTrials.gov, NCT06649045: orforglipron (LY3502970) master protocol"
    }
  ]
};
