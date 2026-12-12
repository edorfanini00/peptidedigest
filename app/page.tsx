import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SectionLabel } from "@/components/Editorial";
import { images, type ImageKey } from "@/components/images";
import { IQONPartner } from "@/components/IQONPartner";

export const metadata: Metadata = {
  alternates: { canonical: "https://peptidedigest.co" },
};

interface CardArticle {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: ImageKey;
  imageLabel?: string;
}

const latestArticles: CardArticle[] = [
{
  "slug": "winnow-peptide-sequencing-confidence-false-discovery",
  "category": "Proteomics",
  "title": "Winnow gives peptide sequencing scores a clearer meaning",
  "image": "winnowAnalysis20261212",
  "date": "December 12, 2026",
  "readTime": "7 min read",
  "excerpt": "Winnow calibrates peptide sequencing scores so researchers can estimate errors in the matches they keep. The new paper shows gains and tests where those estimates become less reliable.",
  "imageLabel": "AI-generated editorial illustration of generic analytical equipment for a mass spectrometry article, not the Winnow laboratory or study equipment."
},
{
  "slug": "peptide-concentration-a280-a205-uv-absorbance",
  "category": "Laboratory methods",
  "title": "A280 or A205? How peptide structure guides a concentration measurement",
  "image": "peptideUv20261212",
  "date": "December 12, 2026",
  "readTime": "7 min read",
  "excerpt": "A weak A280 signal can reflect the amino acids in a peptide. A205 offers another way to measure concentration, with the sequence, buffer and conversion model shaping the result.",
  "imageLabel": "AI-generated editorial illustration of a spectrophotometer and quartz-style cuvettes, not study equipment or a measurement result."
},
{
  "slug": "ion-cloud-peptide-nanofibers-neuron-growth",
  "category": "Materials science",
  "title": "Peptide nanofibers with dense ion clouds boosted neurons in cells, slices and mice",
  "image": "ionCloudGel20261211",
  "date": "December 11, 2026",
  "readTime": "6 min read",
  "excerpt": "Northwestern scientists gave self-assembling peptide fibers an extreme charge, so they hold a cloud of sodium or potassium ions. Neurons grew and fired more, and injured mice improved.",
  "imageLabel": "AI-generated editorial illustration of a laboratory gel sample, not the Northwestern material, laboratory or experiments."
},
{
  "slug": "why-peptide-drugs-injected-not-oral",
  "category": "Research explained",
  "title": "Why most peptide drugs are injected, and how a few work as pills",
  "image": "oralPeptideDissolution20261211",
  "date": "December 11, 2026",
  "readTime": "7 min read",
  "excerpt": "Digestive enzymes and the gut wall stop most swallowed peptides, so most peptide medicines are injected. How oral semaglutide and other exceptions get through.",
  "imageLabel": "AI-generated editorial illustration of a dissolution testing apparatus, not a photograph of a specific laboratory or medicine."
},
{
  "slug": "signal-peptide-peptidase-membrane-thinning",
  "category": "Structural biology",
  "title": "How signal peptide peptidase reshapes a membrane to select its targets",
  "image": "sppGrid20261210",
  "date": "December 10, 2026",
  "readTime": "5 min read",
  "excerpt": "Signal peptidase makes the first cut. New human SPP structures show how membrane thinning and a moving latch position the remaining signal peptide for cleavage.",
  "imageLabel": "AI-generated editorial illustration of electron microscopy grid handling, not the study apparatus or a participating laboratory."
},
{
  "slug": "cis-trans-peptide-bond-proline",
  "category": "Peptide chemistry",
  "title": "Cis vs trans peptide bonds: why proline changes the balance",
  "image": "prolineNmr20261210",
  "date": "December 10, 2026",
  "readTime": "6 min read",
  "excerpt": "Most peptide bonds favor trans geometry. Proline makes cis more competitive at the bond before it, with consequences for protein folding and switching rates.",
  "imageLabel": "AI-generated editorial illustration of laboratory sample tubes, a contextual image for NMR research, not the samples or equipment used in the cited studies."
},
{
  "slug": "glp1-drugs-fracture-risk-older-adults-study",
  "category": "Clinical research",
  "title": "Starting a GLP-1 drug was linked to fewer fractures in adults over 50",
  "image": "glp1FractureStudy20261208",
  "date": "December 9, 2026",
  "readTime": "8 min read",
  "excerpt": "In 298,441 matched pairs, starting a GLP-1 drug went with a 20% lower two-year fracture hazard. What the stricter checks add and what records cannot show.",
  "imageLabel": "AI-generated editorial illustration of a generic research office with a teaching model of a hip joint, not the UCLA team, its data or a real patient."
},
{
  "slug": "what-is-epitalon-research-evidence",
  "category": "Peptide research",
  "title": "What is epitalon? What the research shows",
  "image": "epitalonCellCulture20261208",
  "date": "December 9, 2026",
  "readTime": "7 min read",
  "excerpt": "Epitalon, also spelled epithalon, is a four-amino-acid peptide from a St Petersburg lab. What the lab and human studies found, and what the FDA reviewed.",
  "imageLabel": "AI-generated editorial illustration of a generic cell-culture lab, not the Brunel University London laboratory, its cell lines or any St Petersburg institute."
},
{
  "slug": "antimicrobial-peptides-fast-slow-killers-biofilms",
  "category": "Antimicrobial research",
  "title": "Slower antimicrobial peptides reach deeper into biofilms",
  "image": "antimicrobialBench20261207",
  "date": "December 7, 2026",
  "readTime": "7 min read",
  "excerpt": "Single-cell imaging sorted 14 antimicrobial peptides into two classes. Why the slower class spreads through dense bacteria and stopped biofilm growth.",
  "imageLabel": "AI-generated editorial illustration of a generic microbiology bench, not the Stanford laboratory or the study's experiments."
},
{
  "slug": "what-are-peptideins-microproteins-human-proteome",
  "category": "Peptide biology",
  "title": "What are peptideins? The new category in the human proteome",
  "image": "peptideinProteomics20261207",
  "date": "December 7, 2026",
  "readTime": "8 min read",
  "excerpt": "Peptideins are molecules with proven translation but unproven function. What the TransCODE Nature study established, how microproteins differ, and what remains open.",
  "imageLabel": "AI-generated editorial illustration of a generic proteomics bench, not a TransCODE Consortium laboratory or its data."
},
{
  "slug": "merck-continuous-n-to-c-peptide-synthesis",
  "category": "Peptide manufacturing",
  "title": "Merck's continuous N-to-C peptide synthesis cuts isolation steps",
  "image": "continuousNcps20261203",
  "date": "December 6, 2026",
  "readTime": "6 min read",
  "excerpt": "Merck's N-to-C peptide synthesis joins repeated couplings without intermediate isolation. What the Nature study made, how it reduces waste, and what scale-up must prove.",
  "imageLabel": "AI-generated editorial illustration, not a photograph of Merck's laboratory or the study apparatus."
},
{
  "slug": "brp3-peptide-appetite-pathway-mice",
  "category": "Peptide discovery",
  "title": "BRP3 peptide opens a separate appetite pathway in mice",
  "image": "brp3Biology20261203",
  "date": "December 6, 2026",
  "readTime": "5 min read",
  "excerpt": "BRP3 reduced feeding in mice through neurons distinct from semaglutide's pathway. What the Cell study found, how BRP3 differs from BRP, and why the work is preclinical.",
  "imageLabel": "AI-generated editorial illustration, not a photograph of the Stanford or Copenhagen laboratories or the study."
},
{
  "slug": "survodutide-synchronize-cvot-heart-safety",
  "category": "Clinical research",
  "title": "Survodutide clears heart-safety test in SYNCHRONIZE-CVOT",
  "image": "survodutideCvot20261117",
  "date": "November 24, 2026",
  "readTime": "6 min read",
  "excerpt": "Survodutide met its cardiovascular safety goal in SYNCHRONIZE-CVOT. How glucagon and GLP-1 work together, what non-inferiority means and the tolerability trade-off.",
  "imageLabel": "AI-generated editorial illustration, not a photograph of Boehringer Ingelheim or any trial site."
},
{
  "slug": "is-orforglipron-a-peptide-glp1-pill-attain-osa",
  "category": "Drug discovery",
  "title": "Is orforglipron a peptide? How the GLP-1 pill works",
  "image": "orforglipronChemistry20261117",
  "date": "November 24, 2026",
  "readTime": "7 min read",
  "excerpt": "Orforglipron is a nonpeptide small molecule that activates the GLP-1 receptor. How its chemistry differs from oral semaglutide, and what ATTAIN-OSA found.",
  "imageLabel": "AI-generated concept illustration of a chemistry laboratory, not Lilly or a specific product."
},
  {
    slug: "weight-loss-peptides-how-compounds-differ",
    category: "Science explained",
    date: "November 17, 2026",
    readTime: "7 min read",
    title: "Weight loss peptides: how the compounds differ",
    excerpt: "GLP-1, GIP, glucagon and amylin: understand the differences between peptide molecules, receptor targets and approved medicines.",
    image: "weightLossPathways20261117",
    imageLabel: "AI-generated editorial illustration. Bead chains are a teaching analogy, not accurate molecular structures.",
  },
{
  "slug": "cagrisema-lower-dose-redefine-9-results",
  "category": "Clinical research",
  "title": "CagriSema lower-dose trial finds large weight loss in REDEFINE 9",
  "image": "cagrisemaRedefine920261116",
  "date": "November 16, 2026",
  "readTime": "6 min read",
  "excerpt": "Lower CagriSema doses produced substantial weight loss in REDEFINE 9. What both analyses show, why dose flexibility matters and what the trial cannot compare.",
  "imageLabel": "AI-generated editorial illustration, not a photograph of Novo Nordisk or any trial site."
},
{
  "slug": "glp-1-antagonist-avexitide-post-bariatric-hypoglycemia",
  "category": "Peptide biology",
  "title": "GLP-1 antagonists: why avexitide may help after gastric bypass",
  "image": "avexitideAntagonist20261116",
  "date": "November 16, 2026",
  "readTime": "6 min read",
  "excerpt": "A GLP-1 antagonist blocks rather than activates the receptor. How avexitide targets post-bariatric hypoglycemia, and what the LUCIDITY phase 3 results show.",
  "imageLabel": "AI-generated concept illustration, not a specific person or product."
},
{
  "slug": "semaglutide-hfpef-exercise-filling-pressure-trial",
  "category": "Clinical research",
  "date": "November 15, 2026",
  "readTime": "6 min read",
  "title": "Semaglutide HFpEF trial finds lower heart filling pressure during exercise",
  "excerpt": "In CAMEO-SEMA, semaglutide lowered exercise filling pressure in people with HFpEF and obesity. What the randomized trial reveals about congestion and weight loss.",
  "image": "semaglutideHfpef20261115",
  "imageLabel": "AI-generated editorial illustration of an exercise physiology room, not a photograph of the trial site or the Mayo Clinic."
},
{
  "slug": "how-body-makes-peptide-hormones-glp1-prohormone-convertases",
  "category": "Peptide biology",
  "date": "November 15, 2026",
  "readTime": "5 min read",
  "title": "How the body makes peptide hormones: the cuts that release GLP-1",
  "excerpt": "The body cuts GLP-1 from proglucagon using processing enzymes. How PC1/3 and PC2 shape hormone production, and how that logic led to the preclinical BRP discovery.",
  "image": "peptideHormones20261115",
  "imageLabel": "AI-generated concept illustration of a molecular biology bench, not a specific laboratory."
},
{
  "slug": "tirzepatide-resistance-exercise-lean-mass-strength-trial",
  "category": "Clinical research",
  "date": "November 12, 2026",
  "readTime": "6 min read",
  "title": "Tirzepatide trial: resistance exercise improved strength while limiting lean tissue loss",
  "excerpt": "In a 40 week randomized trial, resistance exercise improved strength and reduced lean tissue loss during tirzepatide treatment, despite similar weight loss.",
  "image": "tirzepatideExercise20261111",
  "imageLabel": "AI generated editorial illustration of an exercise science room, not a photograph of the T-REx trial site."
},
{
  "slug": "peptide-nmr-structure-spectra-ensembles",
  "category": "Analytical science",
  "date": "November 12, 2026",
  "readTime": "6 min read",
  "title": "Peptide NMR: how a spectrum becomes a structure",
  "excerpt": "NMR connects peptide signals to local chemical environments and spatial constraints. Learn why structural models, ensembles and purity measurements differ.",
  "image": "peptideNmr20261111",
  "imageLabel": "AI generated editorial illustration of an NMR laboratory, not a photograph of a particular facility or a verified instrument model."
},
{
  "slug": "elastin-hydration-water-entropic-elasticity",
  "category": "Materials science",
  "date": "November 10, 2026",
  "readTime": "6 min read",
  "title": "Why water helps elastin spring back",
  "excerpt": "A new elastin simulation separates water and protein entropy. Why hydration helps explain recoil, and how the fragment model builds on experiments.",
  "image": "elastinHydration20261110",
  "imageLabel": "AI generated conceptual illustration of a wet ribbon, not elastin itself, a molecular structure or the computational study’s apparatus."
},
{
  "slug": "circular-dichroism-peptide-secondary-structure",
  "category": "Analytical science",
  "date": "November 10, 2026",
  "readTime": "6 min read",
  "title": "Circular dichroism: what a peptide’s curve reveals about its shape",
  "excerpt": "Circular dichroism helps estimate peptide secondary structure. Learn what helix and sheet signals mean, why reference data matter, and what a curve cannot reveal.",
  "image": "circularDichroism20261110",
  "imageLabel": "AI generated illustration of an optical cuvette and laboratory instrument, not a photograph of a specific experiment or a verified instrument model."
},
{
  "slug": "argenx-unnatural-products-peptide-discovery-deal",
  "category": "Biotech business",
  "date": "November 9, 2026",
  "readTime": "5 min read",
  "title": "Argenx adds peptide discovery to its immunology plans with UNP deal",
  "excerpt": "Argenx agrees to acquire Unnatural Products. What its macrocyclic peptide platform adds to antibody discovery, and how the proposed deal builds on their collaboration.",
  "image": "argenxUNP20261109",
  "imageLabel": "AI-generated conceptual editorial illustration of antibody and peptide teaching props, not an argenx or UNP facility or validated molecular structures."
},
{
  "slug": "what-is-retatrutide",
  "category": "Clinical science explained",
  "date": "November 9, 2026",
  "readTime": "6 min read",
  "title": "What is retatrutide? The triple agonist and its trials explained",
  "excerpt": "Retatrutide is Lilly’s investigational triple receptor agonist. Understand its mechanism, TRIUMPH and TRANSCEND trials, comparisons and current approval status.",
  "image": "retatrutideOverview20261109",
  "imageLabel": "AI-generated conceptual editorial illustration of three receptor teaching props, not actual receptor or retatrutide structures or a clinical trial scene."
},
{
  "slug": "peptide-coatings-co2-responsive-gold-hydrogels",
  "category": "Materials science",
  "date": "November 8, 2026",
  "readTime": "6 min read",
  "title": "Peptide coatings turn CO2 into a color signal",
  "excerpt": "Short peptide coatings make gold nanoparticles respond to CO2. A new study carries their color change into hydrogels that can be patterned and reset.",
  "image": "peptideCO2Hydrogel20261108",
  "imageLabel": "AI-generated editorial illustration of a gas-responsive gel concept, not a photograph of the experiment or a validated apparatus."
},
{
  "slug": "peptide-stapling-chemical-bridge-helix-design",
  "category": "Peptide chemistry",
  "date": "November 8, 2026",
  "readTime": "6 min read",
  "title": "Peptide stapling: how a chemical bridge helps hold a helix",
  "excerpt": "Peptide stapling joins selected positions with a chemical bridge. Learn how placement, linker length and the target-facing surface shape a useful peptide helix.",
  "image": "peptideStapling20261108",
  "imageLabel": "AI-generated editorial illustration of a conceptual teaching model, not an experimentally resolved molecular structure or a depiction of the two-chain study model."
},
{
  "slug": "rapid-peptide-mapping-antibodies-direct-infusion",
  "category": "Analytical science",
  "date": "November 7, 2026",
  "readTime": "6 min read",
  "title": "Peptide mapping gets faster by skipping chromatography",
  "excerpt": "A new direct infusion method compared 275 antibody samples in about 12 hours. How faster peptide mapping works and where it fits in research.",
  "image": "rapidPeptideMapping20261107",
  "imageLabel": "AI generated editorial illustration, not the study apparatus or a validated instrument design."
},
{
  "slug": "solid-phase-peptide-synthesis-chain-building",
  "category": "Peptide chemistry",
  "date": "November 7, 2026",
  "readTime": "7 min read",
  "title": "How solid phase peptide synthesis builds a chain, one bond at a time",
  "excerpt": "Solid phase peptide synthesis builds chains on a resin. Follow the coupling cycle, understand missing residues, and see why purification comes afterward.",
  "image": "solidPhaseSynthesis20261107",
  "imageLabel": "AI generated editorial illustration of synthesis equipment, not the cited experiments or a validated apparatus."
},

{
  "slug": "retatrutide-knee-osteoarthritis-triumph-4-results",
  "category": "Clinical research",
  "date": "November 6, 2026",
  "readTime": "6 min read",
  "title": "Retatrutide eased knee osteoarthritis pain in TRIUMPH 4",
  "excerpt": "The TRIUMPH 4 trial found about two points more knee pain improvement with retatrutide than placebo at 68 weeks. What the ACR abstract shows.",
  "image": "retatrutideKnee20261106",
  "imageLabel": "AI generated editorial illustration, not a photograph of the trial or a validated anatomical model."
},
{
  "slug": "peptide-self-assembly-honeycomb-water-channels",
  "category": "Materials science",
  "date": "November 6, 2026",
  "readTime": "7 min read",
  "title": "How nine amino acids build peptide fibers with water channels",
  "excerpt": "Peptide self assembly links short amino acid chains into ordered fibers and hydrogels. A honeycomb study reveals how sequence controls water channels.",
  "image": "peptideHoneycomb20261106",
  "imageLabel": "AI generated editorial illustration of microscopy equipment, not the study apparatus or a validated instrument design."
},

{
  "slug": "lilly-nad-compounded-tirzepatide-claims",
  "category": "Regulation and safety",
  "date": "November 5, 2026",
  "readTime": "6 min read",
  "title": "Why \"personalized\" compounded tirzepatide claims failed a Lilly ad challenge",
  "excerpt": "An advertising review panel told Good Life Meds to drop personalized and health benefit claims for its compounded Tirzepatide+ product. What the record shows.",
  "image": "tirzepatideAdReview20261105",
  "imageLabel": "AI-generated editorial illustration of a desk where advertising copy is reviewed, not a photograph of the cited decision or of any company office."
},
{
  "slug": "ipamorelin-research-what-human-studies-show",
  "category": "Research explainer",
  "date": "November 5, 2026",
  "readTime": "8 min read",
  "title": "Ipamorelin research: what the human studies actually show",
  "excerpt": "Two small human studies, a failed endpoint and a two-death safety file. What the evidence for ipamorelin supports, and why the new HHS policy does not cover it.",
  "image": "ipamorelinAssay20261105",
  "imageLabel": "AI-generated editorial illustration of a clinical laboratory bench, not a photograph of a named laboratory, instrument or study result."
},
{
  "slug": "hhs-peptide-compounding-opposition-safety-debate",
  "category": "Regulation and safety",
  "date": "November 4, 2026",
  "readTime": "5 min read",
  "title": "Why ASHP and safety groups challenge the HHS peptide policy",
  "excerpt": "ASHP acknowledged safeguards in the HHS peptide compounding policy. Earlier letters and a petition show why evidence and enforcement remain disputed.",
  "image": "peptideOpposition20261104",
  "imageLabel": "AI-generated editorial illustration of laboratory work, not a photograph of a named facility or an event in this report."
},
{
  "slug": "retatrutide-vial-testing-us-australia-findings",
  "category": "Regulation and safety",
  "date": "November 4, 2026",
  "readTime": "5 min read",
  "title": "What US and Australian tests found in vials labelled retatrutide",
  "excerpt": "Reported retatrutide vial tests found an apparent identity mismatch, bacteria and label-amount discrepancies. Each finding answers a different question.",
  "image": "retatrutideTesting20261104",
  "imageLabel": "AI-generated editorial illustration of a vial on an evidence bag, not a photograph of the tested samples or a validated instrument design."
},
  {
    slug: "what-are-peptides",
    category: "Explainer",
    date: "November 3, 2026",
    readTime: "8 min read",
    title: "What are peptides? Structure, synthesis and laboratory testing",
    excerpt: "Amino acid chains, the size boundary with proteins, laboratory synthesis and what analytical tests can establish. A sourced introduction to peptide chemistry.",
    image: "peptideBasicsSynthesizer",
  },
  {
    slug: "peptide-calculator",
    category: "Laboratory tool",
    date: "November 3, 2026",
    readTime: "5 min read",
    title: "Peptide calculator: concentration and portion math",
    excerpt: "Check research solution concentration, portion volume and portions per vial. Includes a worked example and the limits of the calculation.",
    image: "peptideMathPipettes",
  },
{
  "slug": "richard-norton-peptide-death-coroner-finding",
  "category": "Regulation and safety",
  "title": "Richard Norton's death was triggered by a peptide injection, coroner finds",
  "image": "nortonCoronerCourthouse20261102",
  "date": "November 2, 2026",
  "readTime": "7 min read",
  "excerpt": "A Victorian coroner found the actor died of anaphylaxis after injecting a prescribed CJC1295 and ipamorelin blend, and asked Australia's regulator to consider a Schedule 10 ban.",
  "imageLabel": "AI-generated editorial illustration of a courthouse exterior, not a photograph of the Coroners Court of Victoria."
},
{
  "slug": "tradipitant-glp1-vomiting-phase-3-semaglutide",
  "category": "Clinical research",
  "title": "Can a motion sickness pill stop semaglutide vomiting? What Vanda's Phase 3 trial found",
  "image": "tradipitantGlp1Vomiting20261102",
  "date": "November 2, 2026",
  "readTime": "6 min read",
  "excerpt": "After a single 1 mg semaglutide dose, vomiting hit 43.0% of people on tradipitant and 58.5% on placebo. The data come from Vanda's release, and the pill is approved only for motion sickness.",
  "imageLabel": "AI-generated editorial illustration of a clinical research day room, not a photograph of a trial site."
},
{
  "slug": "retatrutide-transcend-t2d-2-ozempic-head-to-head",
  "category": "Clinical research",
  "title": "Retatrutide beats Ozempic in the first Phase 3 head-to-head diabetes trial",
  "image": "retatrutideTranscend20261030",
  "date": "October 30, 2026",
  "readTime": "6 min read",
  "excerpt": "In 1,298 adults with type 2 diabetes, retatrutide cut A1C by 2.2 points and body weight by about 20% at 80 weeks. Ozempic 2 mg produced 1.8 points and 9.4%. Retatrutide is not approved.",
  "imageLabel": "AI-generated editorial illustration of a diabetes clinic consultation desk, not a photograph of a trial site."
},
{
  "slug": "scorpion-venom-peptide-opis16a-truncation",
  "category": "Research explained",
  "title": "A scorpion peptide cut to 16 amino acids kills resistant bacteria. Cut to 8, it stops working",
  "image": "scorpionOpis16a20261030",
  "date": "October 30, 2026",
  "readTime": "6 min read",
  "excerpt": "Researchers screened 116 antimicrobial peptides from African wildlife and shortened a scorpion venom peptide to 16 residues. New work explains how it breaks Gram-negative membranes and why the 8-residue version failed.",
  "imageLabel": "AI-generated editorial illustration of a microbiology bench, not a photograph of the cited experiment."
},
{
  "slug": "hhs-peptide-compounding-policy-2026",
  "category": "Regulatory",
  "title": "HHS peptide policy: what it allows and who it leaves out",
  "image": "hhsPeptidePolicy20261029",
  "date": "October 29, 2026",
  "readTime": "6 min read",
  "excerpt": "HHS filed a policy on October 28, 2026 that lets licensed pharmacies and physicians compound six peptides without federal enforcement action. Research-use-only sellers are not covered.",
  "imageLabel": "AI-generated editorial illustration of a compounding pharmacy workspace, not a photograph of a named facility."
},
{
  "slug": "retatrutide-sleep-apnea-triumph-osa-results",
  "category": "Clinical research",
  "title": "Retatrutide reduced sleep apnea severity in two Phase 3 trials",
  "image": "retatrutideOsa20261029",
  "date": "October 29, 2026",
  "readTime": "7 min read",
  "excerpt": "Two Phase 3 trials cut the apnea-hypopnea index at 80 weeks in obstructive sleep apnea. The published paper reports two different sets of results and explains why.",
  "imageLabel": "AI-generated editorial illustration of sleep study monitoring equipment, not a photograph of a trial site."
},
{
  "slug": "fluorescent-peptide-labels-change-experiment",
  "category": "Research explained",
  "title": "Fluorescent peptide labels can change the experiment they reveal",
  "image": "fluorescentLabels20261028",
  "date": "October 28, 2026",
  "readTime": "5 min read",
  "excerpt": "A fluorescent tag can change peptide membrane binding, shape and distribution. Three studies explain why a brighter signal needs a chemical check.",
  "imageLabel": "AI-generated editorial illustration of microscopy equipment, not a photograph of the cited experiments or a validated instrument design."
},
{
  "slug": "scrambled-peptide-controls-not-inactive",
  "category": "Research explained",
  "title": "Why a scrambled peptide control is not automatically inactive",
  "image": "scrambledControls20261028",
  "date": "October 28, 2026",
  "readTime": "5 min read",
  "excerpt": "Scrambling preserves amino acid composition, but can change assembly and cell responses. Three experiments show what a useful negative control must establish.",
  "imageLabel": "AI-generated editorial illustration of laboratory samples, not a photograph or result of the cited experiments."
},
{
  "slug": "elicio-eli-002-amplify-7p-esmo-results",
  "category": "Clinical research",
  "title": "ELI-002 at ESMO: what AMPLIFY-7P shows after missing its main endpoint",
  "image": "elicioImmuneAssay20261026",
  "date": "October 26, 2026",
  "readTime": "5 min read",
  "excerpt": "ELI-002 7P missed its primary pancreatic cancer trial endpoint. The ESMO analysis explains the ctDNA subgroup signal, immune responses and Phase 3 questions.",
  "imageLabel": "AI-generated editorial illustration of immune assay equipment, not a photograph of AMPLIFY-7P or a validated instrument design."
},
{
  "slug": "peptide-n-terminal-acetylation-c-terminal-amidation",
  "category": "Research explained",
  "title": "Peptide acetylation and amidation: why changing the ends changes the assay",
  "image": "terminalSynthesis20261026",
  "date": "October 26, 2026",
  "readTime": "5 min read",
  "excerpt": "N-terminal acetylation and C-terminal amidation change peptide charge and recognition. Studies show why greater stability does not guarantee greater activity.",
  "imageLabel": "AI-generated editorial illustration of peptide synthesis materials, not a photograph of the cited experiments or a validated synthesis setup."
},
{
  "slug": "gilead-pepstar-hcxt-2001-oral-peptide-deal",
  "category": "Industry news",
  "title": "Gilead's $1.275 billion PepStar deal: what HCXT-2001 adds",
  "image": "gileadHcxt20261025",
  "date": "October 25, 2026",
  "readTime": "4 min read",
  "excerpt": "Gilead agreed to pay $1.275 billion upfront at closing for HCXT-2001. What the oral IL-23 receptor peptide adds, and how it differs from emvistegrast.",
  "imageLabel": "AI-generated editorial illustration of a fictional Gilead campus sign, not a photograph of the event or an actual Gilead facility."
},
{
  "slug": "leucine-isoleucine-peptide-mass-spectrometry",
  "category": "Research explained",
  "title": "Leucine vs isoleucine: what peptide mass spectrometry can resolve",
  "image": "leuIleMassSpec20261025",
  "date": "October 25, 2026",
  "readTime": "5 min read",
  "excerpt": "Leucine and isoleucine have the same exact mass. How specialized peptide fragmentation can distinguish them, and why a mass match leaves sequence ambiguity.",
  "imageLabel": "AI-generated editorial illustration of mass spectrometry equipment, not a photograph of the cited experiments or a validated instrument design."
},
{
  "slug": "cyclic-peptide-libraries-proteome-screening",
  "category": "Research explained",
  "title": "Cyclic peptide libraries: how protein fragments become binding candidates",
  "image": "cyclicLibrary20261024",
  "date": "October 24, 2026",
  "readTime": "5 min read",
  "excerpt": "How researchers build and decode cyclic peptide libraries, what a 15,217-member proteome study found, and why a binding hit still needs validation.",
  "imageLabel": "AI-generated editorial illustration of peptide library screening equipment, not a photograph of the cited studies or a validated apparatus."
},
{
  "slug": "peptide-receptor-desensitization-internalization",
  "category": "Research explained",
  "title": "Receptor desensitization: why a peptide's signal can fade after binding",
  "image": "receptorTrafficking20261024",
  "date": "October 24, 2026",
  "readTime": "5 min read",
  "excerpt": "Binding affinity cannot explain how a cell responds over time. GLP-1 receptor experiments separate desensitization, internalization and recycling.",
  "imageLabel": "AI-generated editorial illustration of cell imaging equipment, not a photograph of the cited experiments or a validated instrument design."
},
{
  "slug": "icotrokinra-ulcerative-colitis-76-week-anthem-uc",
  "category": "Clinical research",
  "title": "Icotrokinra in ulcerative colitis: what 76 week remission results mean",
  "image": "icotrokinraUc20261023",
  "date": "October 23, 2026",
  "readTime": "4 min read",
  "excerpt": "ANTHEM-UC followup found remission at 76 weeks among selected responders. How the extension differs from icotrokinra’s randomized ulcerative colitis trial.",
  "imageLabel": "AI-generated editorial illustration of a generic pathology concept, not a photograph of ANTHEM-UC or an actual trial facility."
},
{
  "slug": "peptide-lc-ms-ion-suppression-matrix-effects",
  "category": "Research explained",
  "title": "Why peptide LC-MS signal can change without a concentration change",
  "image": "peptideIonSuppression20261023",
  "date": "October 23, 2026",
  "readTime": "4 min read",
  "excerpt": "Ion suppression can weaken peptide LC-MS signals. How matrix effects, sample recovery and isotope standards change the meaning of a chromatographic peak.",
  "imageLabel": "AI-generated editorial illustration of generic analytical hardware, not a photograph of the cited experiments or a validated instrument design."
},
{
  "slug": "asc36o-oral-amylin-phase-1-human-absorption",
  "category": "Clinical research",
  "title": "Ascletis’ oral amylin ASC36o reaches Phase 1: the human absorption question",
  "image": "oralAmylin20261022",
  "date": "October 22, 2026",
  "readTime": "4 min read",
  "excerpt": "Ascletis says oral amylin ASC36o is in US Phase 1. Why its forthcoming human pharmacokinetic data matter more than animal exposure claims.",
  "imageLabel": "AI-generated editorial illustration of a generic pharmacokinetics laboratory, not an Ascletis facility or study photograph. Instrument design is not validated; screen data are illustrative."
},
{
  "slug": "peptide-cell-uptake-cytosolic-delivery-endosomal-escape",
  "category": "Research explained",
  "title": "Peptide cell uptake is not cytosolic delivery: why glowing cells can mislead",
  "image": "cytosolicDelivery20261022",
  "date": "October 22, 2026",
  "readTime": "4 min read",
  "excerpt": "A fluorescent cell can hold peptides in endosomes without delivering them to intracellular targets. What CAPA and SLEEQ experiments actually measure.",
  "imageLabel": "AI-generated editorial illustration of fluorescence microscopy, not a photograph of the cited experiments or a validated instrument design. Screen signals are illustrative."
},
{
  "slug": "pemvidutide-aasld-2026-liver-markers-biopsy",
  "category": "Clinical research",
  "title": "Pemvidutide heads to AASLD with liver-marker results beyond its early biopsies",
  "image": "pemvidutideLiver20261021",
  "date": "October 21, 2026",
  "readTime": "4 min read",
  "excerpt": "Altimmune plans a 48-week pemvidutide responder analysis at AASLD. How liver stiffness and blood markers differ from the IMPACT trial’s earlier biopsy results.",
  "imageLabel": "AI-generated editorial illustration of liver-assessment equipment, not a photograph of the IMPACT trial or an actual clinical facility."
},
{
  "slug": "peptide-immunogenicity-anti-drug-antibodies",
  "category": "Research explained",
  "title": "Peptide immunogenicity: what anti-drug antibodies can tell us",
  "image": "peptideImmunogenicity20261021",
  "date": "October 21, 2026",
  "readTime": "4 min read",
  "excerpt": "Anti-drug antibodies can bind a peptide without proving treatment failure. Learn how neutralization tests, drug exposure and clinical outcomes fit together.",
  "imageLabel": "AI-generated editorial illustration of antibody-testing equipment, not a photograph of the cited studies or a validated instrument design."
},
{
  "slug": "samsung-polypeptide-tender-offer-closing-timeline",
  "category": "Industry news",
  "title": "Samsung’s PolyPeptide offer clears a hurdle as closing moves later",
  "image": "peptideManufacturing20261020",
  "date": "October 20, 2026",
  "readTime": "4 min read",
  "excerpt": "Samsung’s PolyPeptide tender passed its acceptance threshold. Why closing remains pending, what the revised timetable says and where factory expansion stands.",
  "imageLabel": "AI-generated editorial illustration of manufacturing equipment, not a photograph of a Samsung or PolyPeptide facility."
},
{
  "slug": "ic50-ec50-kd-peptide-potency-binding-affinity",
  "category": "Research explained",
  "title": "IC50 vs EC50: why peptide potency is not binding affinity",
  "image": "peptideAssay20261020",
  "date": "October 20, 2026",
  "readTime": "5 min read",
  "excerpt": "Learn what IC50, EC50, Kd and Ki measure, why peptide binding can diverge from cellular activity, and what to check before comparing assay numbers.",
  "imageLabel": "AI-generated editorial illustration of laboratory assay equipment, not a photograph of the cited experiment or a validated instrument design."
},
{
  "slug": "yuviwel-navepegritide-chmp-achondroplasia-opinion",
  "category": "Clinical research",
  "title": "Yuviwel receives a positive CHMP opinion: what the growth results show",
  "image": "yuviwelGrowthMeasurement",
  "date": "October 19, 2026",
  "readTime": "5 min read",
  "excerpt": "Yuviwel’s positive CHMP opinion moves navepegritide toward EU authorization for achondroplasia. What the 52-week growth and safety results establish.",
  "imageLabel": "AI-generated editorial illustration, not a photograph of an actual trial."
},
{
  "slug": "albumin-binding-peptide-half-life",
  "category": "Science",
  "title": "How albumin binding extends peptide half-life, and what it can cost",
  "image": "albuminBindingDialysis",
  "date": "October 19, 2026",
  "readTime": "6 min read",
  "excerpt": "Albumin can extend peptide circulation through binding and cellular recycling. Three studies explain the measurements, mechanisms and tradeoffs in target activity.",
  "imageLabel": "AI-generated editorial illustration, not a photograph of an actual experiment or a validated instrument design."
},
{
  "slug": "ryz101-action-1-phase-3-interim-results",
  "category": "Clinical research",
  "title": "RYZ101 ACTION-1: BMS reports positive Phase 3 interim results",
  "image": "ryz101Radiopharmacy",
  "date": "October 17, 2026",
  "readTime": "5 min read",
  "excerpt": "BMS reports a positive RYZ101 ACTION-1 interim analysis. The population, comparator and progression-free survival endpoint explain what the announcement means.",
  "imageLabel": "AI-generated editorial illustration, not a photograph of an actual trial."
},
{
  "slug": "methionine-oxidation-peptide-mass-spectrometry-artifacts",
  "category": "Science",
  "title": "Methionine oxidation: when peptide analysis changes the sample",
  "image": "peptideOxidationSource",
  "date": "October 17, 2026",
  "readTime": "6 min read",
  "excerpt": "An oxidized peptide peak can arise during mass spectrometry. Three studies explain the methionine mass shift, instrument artifacts and ways to trace the change.",
  "imageLabel": "AI-generated editorial illustration, not a photograph of an actual experiment."
},
{
  "slug": "tirzepatide-heart-failure-surpass-cvot-analysis",
  "category": "Clinical research",
  "title": "Tirzepatide heart failure analysis finds a survival signal",
  "image": "tirzepatideHeartFailureAnalysis",
  "date": "October 16, 2026",
  "readTime": "5 min read",
  "excerpt": "An exploratory SURPASS CVOT analysis favored tirzepatide on a combined death and heart failure outcome. The component results explain its limits.",
  "imageLabel": "AI-generated editorial illustration"
},
{
  "slug": "ss31-cardiolipin-mitochondrial-mechanism",
  "category": "Science",
  "title": "SS31 and cardiolipin: how the mitochondrial peptide works",
  "image": "ss31MembraneResearch",
  "date": "October 16, 2026",
  "readTime": "4 min read",
  "excerpt": "How SS31 interacts with cardiolipin and mitochondrial proteins, what laboratory experiments reveal, and where the human evidence remains limited.",
  "imageLabel": "AI-generated editorial illustration"
},
{
  "slug": "vk2735-oral-phase-3-sunrise-trials",
  "category": "Clinical research",
  "title": "Oral VK2735 Phase 3: what Viking’s two SUNRISE trials will test",
  "image": "vk2735TrialPlanning",
  "date": "October 15, 2026",
  "readTime": "5 min read",
  "excerpt": "Viking’s oral VK2735 Phase 3 program pairs trials in adults with and without type 2 diabetes. What the 68 week design measures and the registry says about timing."
},
{
  "slug": "peptide-tfa-vs-acetate-counterion-assay-results",
  "category": "Science",
  "title": "TFA vs acetate peptide salts: why assay results can change",
  "image": "peptideCounterionAnalysis",
  "date": "October 15, 2026",
  "readTime": "6 min read",
  "excerpt": "The same peptide sequence can behave differently as a TFA, acetate or chloride salt. Three primary studies show why the assay determines the comparison."
},

  {
    "slug": "semaglutide-hfpef-animal-study-without-weight-loss",
    "category": "Preclinical research",
    "date": "October 14, 2026",
    "readTime": "7 min read",
    "title": "Semaglutide improved heart filling in animals without significant weight loss",
    "excerpt": "A Cedars-Sinai semaglutide study found better heart filling in rats and minipigs without significant weight loss. How it differs from human HFpEF evidence.",
    "image": "semaglutideHeartResearch"
  },
  {
    "slug": "peptide-disulfide-bond-isomers-same-mass",
    "category": "Science",
    "date": "October 14, 2026",
    "readTime": "7 min read",
    "title": "Same mass, different disulfide bonds: the peptide identity problem",
    "excerpt": "Peptides can share an intact mass while their disulfide bonds connect different cysteines. Three cone-snail studies explain how researchers tell them apart.",
    "image": "disulfideConeShells"
  },

  {
    "slug": "glp1-discontinuation-weight-regain-meals-app-pilot-trial",
    "category": "Clinical research",
    "date": "October 13, 2026",
    "readTime": "7 min read",
    "title": "GLP-1 withdrawal pilot finds less weight regain with meals or an app",
    "excerpt": "A 39-person GLP-1 withdrawal pilot found less weight regain with meals or Noom. The four-month results, trial endpoints and funding explain its limits.",
    "image": "glp1WithdrawalSupport"
  },
  {
    "slug": "peptide-deamidation-isoaspartate-mass-shift",
    "category": "Science",
    "date": "October 13, 2026",
    "readTime": "7 min read",
    "title": "Peptide deamidation: how a small mass change can alter the backbone",
    "excerpt": "Peptide deamidation adds about 0.984 daltons but can also form isoaspartate. Model experiments explain the chemistry and why mass alone can miss it.",
    "image": "peptideDeamidationAnalysis"
  },
  {
    "slug": "eb613-oral-osteoporosis-phase-3-bone-density",
    "category": "Clinical research",
    "date": "October 12, 2026",
    "readTime": "6 min read",
    "title": "EB613 phase 3 plans put bone density at the center of an oral osteoporosis trial",
    "excerpt": "Entera's planned EB613 phase 3 trial would test hip bone density. What the oral osteoporosis peptide's earlier study and FDA surrogate endpoint mean.",
    "image": "eb613BoneDensity"
  },
  {
    "slug": "peptide-aggregation-assay-measurement-pitfalls",
    "category": "Science",
    "date": "October 12, 2026",
    "readTime": "8 min read",
    "title": "What a peptide aggregation assay can miss",
    "excerpt": "Peptide aggregation changes more than a fluorescence curve. Experiments show how starting aggregates, dye concentration and measurement choices affect results.",
    "image": "peptideAggregationAssay"
  }
];

const featuredArticle: CardArticle = {
  slug: "apex-peptides-raided-what-researchers-need-to-know",
  category: "Industry",
  date: "September 25, 2026",
  readTime: "6 min read",
  title: "Apex Peptides Update: Federal Searches and a Temporary Closure Notice",
  excerpt:
    "Federal agents searched an Apex-linked warehouse on September 23. The next day, KCAU reported a temporary closure notice on Apex Peptides’ website.",
  image: "apexRaid",
};

const industryArticles: CardArticle[] = [
  {
    "slug": "body-science-supplements-garman-sentencing",
    "category": "Industry",
    "date": "October 2, 2026",
    "readTime": "4 min read",
    "title": "Body Science Supplements owner ordered to forfeit $180,000 in drug case",
    "excerpt": "Federal prosecutors announced one year of probation and $180,000 forfeiture in a SARMs and SERMs case involving misleading labels and sales proceeds.",
    "image": "supplementRecords"
  },
  {
    slug: "what-happened-to-apex-peptides",
    category: "Industry",
    date: "September 25, 2026",
    readTime: "6 min read",
    title: "What Happened to Apex Peptides? Searches and Closure Questions",
    excerpt:
      "After the September 23 searches, KCAU reported a temporary closure notice and nearly empty Apex Peptides catalog the next day.",
    image: "apexWarehouse",
  },
  {
    slug: "what-happened-to-peptide-sciences",
    category: "Industry",
    date: "September 25, 2026",
    readTime: "7 min read",
    title: "What Happened to Peptide Sciences? Its Shutdown Notice Explained",
    excerpt:
      "Peptide Sciences says it voluntarily shut down research-product sales. Its notice disavows claimed successors but does not identify a government-ordered closure.",
    image: "researchVials",
  },
  {
    slug: "amino-asylum-raid-what-happened",
    category: "Industry",
    date: "September 25, 2026",
    readTime: "6 min read",
    title: "Amino Asylum Shutdown Reports: What Is Documented",
    excerpt:
      "PeptideExaminer reports a June 2025 Amino Asylum raid and shutdown, without an identified agency case document; Paradigm Peptides is a separate case.",
    image: "padlock",
  },
  {
    slug: "paradigm-peptides-prison-sentence",
    category: "Industry",
    date: "September 25, 2026",
    readTime: "6 min read",
    title: "Paradigm Peptides Owner Sentenced to 70 Months in Federal Prison",
    excerpt:
      "The DOJ records Matthew Kawa's July 30, 2026 sentence of 70 months, a separate $5 million judgment and a case-specific victim-witness process.",
    image: "dojBuilding",
  },
];

const regulatoryArticles: CardArticle[] = [
  {
    slug: "taltz-zepbound-psoriasis-biomarker-results",
    category: "Clinical research",
    date: "October 11, 2026",
    readTime: "6 min read",
    title: "Taltz and Zepbound: what the new psoriasis biomarker results add",
    excerpt: "Lilly's TOGETHER-PsO biomarker results offer clues to Taltz and Zepbound's psoriasis response. How the blood findings compare with the clinical trial.",
    image: "togetherPsoBiomarkers",
  },
  {
    slug: "cyclic-peptides-stability-cell-permeability",
    category: "Science",
    date: "October 11, 2026",
    readTime: "6 min read",
    title: "Cyclic peptides: why a ring can improve stability but not guarantee cell entry",
    excerpt: "Why peptide cyclization can resist enzymes without guaranteeing cell entry. Bench studies show how ring chemistry, shape and membrane damage change the answer.",
    image: "cyclicPeptidePermeability",
  },
  {
    "slug": "semaglutide-kidney-biopsy-trial-remodel-results",
    "category": "Clinical research",
    "date": "October 8, 2026",
    "readTime": "7 min read",
    "title": "Semaglutide kidney trial misses its main MRI goals, but biopsies offer clues",
    "excerpt": "REMODEL studied semaglutide in 106 people, including 33 in a kidney biopsy group. Main MRI tests were negative; vessel and gene signals offer clues.",
    "image": "semaglutideKidneyMri"
  },
  {
    "slug": "what-is-amylin-amylin-analogs-vs-glp-1",
    "category": "Science",
    "date": "October 8, 2026",
    "readTime": "7 min read",
    "title": "Amylin vs GLP-1: how the hormones and drugs differ",
    "excerpt": "Amylin vs GLP-1: amylin is a hormone released with insulin, GLP-1 is a gut hormone. How amylin analogs such as cagrilintide differ from GLP-1 drugs and what trials show.",
    "image": "amylinHistologyBench"
  },

  {
    "slug": "icotrokinra-psoriasis-two-year-iconic-total-results",
    "category": "Clinical research",
    "date": "October 4, 2026",
    "readTime": "6 min read",
    "title": "Icotrokinra psoriasis results: what the two-year follow-up adds",
    "excerpt": "J&J reports psoriasis follow-up through week 112. What the original randomized trial showed, why body site matters, and how to read the longer-term results.",
    "image": "icotrokinraDermatology"
  },
  {
    "slug": "d-vs-l-amino-acids-peptide-signaling",
    "category": "Science",
    "date": "October 4, 2026",
    "readTime": "5 min read",
    "title": "D vs L amino acids: how one flip changes a peptide signal",
    "excerpt": "D and L amino acids can give a peptide different receptor preferences without changing its mass. What animal peptide experiments reveal about chirality.",
    "image": "aplysiaSeaHare"
  },

  {
    "slug": "eloratzp-phase-2-results-weight-loss-tolerability",
    "category": "Clinical research",
    "date": "October 3, 2026",
    "readTime": "5 min read",
    "title": "Lilly reports greater weight loss with EloraTZP, but higher withdrawal rates",
    "excerpt": "Lilly's 48 week trial compared EloraTZP with tirzepatide alone. Greater average weight loss came with more adverse-event withdrawals and an important analysis assumption.",
    "image": "eloratzpAssessment"
  },
  {
    "slug": "endotoxin-vs-sterility-peptide-research",
    "category": "Science",
    "date": "October 3, 2026",
    "readTime": "7 min read",
    "title": "Endotoxin vs sterility: why sterile does not mean endotoxin free",
    "excerpt": "Laboratory studies show why bacterial fragments can remain after filtration and how an endotoxin assay can miss material that still activates immune cells.",
    "image": "endotoxinAssay"
  },
  {
    "slug": "peptide-content-vs-purity-measurement",
    "category": "Science",
    "date": "October 2, 2026",
    "readTime": "7 min read",
    "title": "Peptide content vs purity: why the numbers answer different questions",
    "excerpt": "A real laboratory comparison shows how water, counterions and a hidden structural impurity change the amount of peptide assigned to a sample.",
    "image": "analyticalContent"
  },
  {
    slug: "fda-second-pcac-peptides-february-2027",
    category: "Regulatory",
    date: "2026-10-01",
    readTime: "6 min read",
    image: "fdaPcacSecond",
    title: "FDA's second peptide review: what the February 2027 target means",
    excerpt: "FDA plans to review five substances before the end of February 2027. The meeting day remains unspecified in its early announcement. How the agenda, GHK-Cu category history and compounding process fit together.",
  },
  {
    slug: "fda-import-alert-66-80-glp1-api-border-enforcement",
    category: "Regulatory",
    date: "2026-09-30",
    readTime: "7 min read",
    image: "glp1ImportAlert",
    title:
      "FDA's GLP-1 import alert: what the September 2026 update adds and why one Green List manufacturer is under scrutiny",
    excerpt:
      "The FDA revised Import Alert 66-80 on September 21, expanding its detention authority to new peptide product codes and adding orforglipron to the Green List. The August revision also disclosed that a Chinese manufacturer allegedly relabeled unapproved semaglutide API from an unlisted facility and altered records.",
  },
  {
    slug: "fda-pcac-peptide-compounding-vote-2026",
    category: "Regulatory",
    date: "2026-09-29",
    readTime: "7 min read",
    image: "fdaPcacMeeting",
    title: "What the FDA's July 2026 peptide compounding vote actually changes",
    excerpt:
      "An FDA advisory panel recommended six peptides for the compounding list over staff objections. What the vote means for rulemaking, patient-specific prescriptions and research use.",
  },
  {
    slug: "ghk-cu-peptide-research-what-studies-show",
    category: "Compound research",
    date: "2026-10-01",
    readTime: "6 min read",
    image: "ghkCuCollagen",
    title: "GHK-Cu and copper peptides for skin: what studies show",
    excerpt: "How GHK-Cu differs from palmitoylated peptides and acetyl hexapeptide-8, and why an ingredient's chemistry, formulation and human evidence belong together.",
  },
  {
    slug: "kpv-peptide-research-what-studies-show",
    category: "Compound research",
    date: "2026-09-29",
    readTime: "6 min read",
    image: "kpvLabVial",
    title:
      "KPV peptide: what the research actually shows on gut inflammation and wound healing",
    excerpt:
      "KPV is a three-amino-acid fragment of alpha-MSH with a credible preclinical record in colitis models and wound biology. When the FDA reviewed it in July 2026, staff found no human trial data sufficient to establish effectiveness for its nominated uses.",
  },
  {
    slug: "retatrutide-triumph-1-phase-3-results-2026",
    category: "Clinical research",
    date: "September 28, 2026",
    readTime: "8 min read",
    title: "Lilly reports Phase 3 obesity results for retatrutide: what TRIUMPH-1 showed",
    excerpt: "All three doses met primary endpoints in 2,339 adults. At 12 mg, 45.3% of participants lost at least 30% of body weight by week 80. What the trial data establishes and what comes next.",
    image: "retatrutideTriumph",
  },
  {
    slug: "fda-glp1-compounding-exclusion-proposed-rule-2026",
    category: "Regulatory",
    date: "September 28, 2026",
    readTime: "7 min read",
    title: "FDA moves to permanently close bulk compounding of GLP-1 drugs: what the proposed rule means",
    excerpt: "On April 30, 2026, FDA proposed excluding semaglutide, tirzepatide and liraglutide from the 503B bulks list permanently. What the rule targets, how it differs from the RUO letters, and what remains open.",
    image: "glp1CompoundingFacility",
  },
  {
    slug: "mots-c-mitochondria-peptide-research",
    category: "Compound research",
    date: "2026-09-30",
    readTime: "7 min read",
    image: "motscMitochondria",
    title:
      "MOTS-c: the peptide your mitochondria make and what the research says it does",
    excerpt:
      "MOTS-c is encoded not by nuclear DNA but by the mitochondrial genome itself. Rodent studies show it activates AMPK through the folate-AICAR pathway, improving insulin sensitivity. A 2025 paper found it reduced beta-cell senescence in diabetes mice. Human data remains limited.",
  },
  {
    slug: "enicepatide-phase-2-diabetes-results-september-2026",
    category: "Clinical research",
    date: "September 27, 2026",
    readTime: "5 min read",
    title: "Roche reports Phase 2 enicepatide results in adults with type 2 diabetes",
    excerpt: "The 447 participant trial reported lower blood sugar and body weight. The public summary leaves the placebo comparison and endpoint timing unresolved.",
    image: "enicepatideComparison",
  },
  {
    slug: "peptide-adsorption-glass-plastic-lab-results",
    category: "Science",
    date: "September 27, 2026",
    readTime: "7 min read",
    title: "Why a peptide can disappear from a tube without breaking down",
    excerpt: "Four bench studies trace peptide loss from container walls to distorted calibration curves, with different results across materials and methods.",
    image: "peptideAdsorption",
  },
  {
    slug: "empower-pharmacy-fda-warning-letter-september-2026",
    category: "Regulatory",
    date: "September 26, 2026",
    readTime: "9 min read",
    title: "Empower Pharmacy FDA warning: what the September letter establishes",
    excerpt: "The November 2025 inspection, the September 18 letter and the evidence FDA wants for sterile production controls. A warning is not a recall.",
    image: "empowerControls",
  },
  {
    slug: "peptide-freeze-thaw-stability-lab-evidence",
    category: "Science",
    date: "September 26, 2026",
    readTime: "8 min read",
    title: "Does freezing and thawing damage research peptides? What laboratory studies show",
    excerpt: "Three bench studies distinguish peptide recovery, average instrument signal and measurement variability. None supplies a universal shelf life.",
    image: "peptideStorage",
  },
  {
    slug: "how-to-read-peptide-coa",
    category: "Guide",
    date: "September 25, 2026",
    readTime: "6 min read",
    title: "How to read a peptide COA: purity, identity and amount",
    excerpt:
      "Follow a peptide certificate of analysis from its sample and lot numbers through HPLC purity, identity testing, quantity and verification with the issuing lab.",
    image: "hplc",
  },
  {
    slug: "what-does-research-use-only-mean",
    category: "Explainer",
    date: "September 25, 2026",
    readTime: "6 min read",
    title: "What Does Research Use Only (RUO) Actually Mean in 2026?",
    excerpt:
      "FDA's research use only labeling rule addresses in vitro diagnostic products in the laboratory research phase, not all lab products or peptides. FDA looks at intended use beyond the label; its August 2026 warning letters said RUO statements did not change its findings about the named peptide sellers' products.",
    image: "magnifier",
  },
  {
    slug: "eli-lilly-lawsuits-research-peptide-sellers",
    category: "Litigation",
    date: "September 25, 2026",
    readTime: "6 min read",
    title: "Eli Lilly Sues Research Use Only Peptide Sellers: The 2026 Cases Explained",
    excerpt:
      "Eli Lilly filed six federal civil lawsuits in August 2026, four against online research use only peptide sellers. One case was voluntarily dismissed on September 2; the others require separate docket checks.",
    image: "lillyHq",
  },
  {
    slug: "fda-warning-letters-peptide-sellers-august-2026",
    category: "Regulatory",
    date: "September 25, 2026",
    readTime: "6 min read",
    title: "FDA's August 24, 2026 Warning Letters to Online Peptide Sellers",
    excerpt:
      "FDA sent August 2026 warning letters to online peptide sellers, including Peptide Partners LLC and Royal Peptides LLC. What the letters allege and why an RUO label alone did not change FDA’s assessment.",
    image: "fdaSign",
  },
  {
    slug: "state-crackdown-research-peptides-2026",
    category: "Regulatory",
    date: "September 25, 2026",
    readTime: "6 min read",
    title: "Which States Are Cracking Down on Research-Grade Peptides in 2026?",
    excerpt:
      "Alabama, Mississippi and South Carolina medical boards told licensed providers in 2026 they may not use research-grade peptides with patients. Ohio's pharmacy board says clinics cannot possess them.",
    image: "alabamaCapitol",
  },
  {
    slug: "peptide-enforcement-2026",
    category: "Regulatory",
    date: "September 25, 2026",
    readTime: "8 min read",
    title: "2026 Peptide Enforcement: The Major Documented Actions",
    excerpt:
      "Dated 2026 actions involving Paradigm Peptides and Apex-linked properties, with Peptide Sciences' undated shutdown notice kept separate.",
    image: "gavel",
  },
  {
    slug: "compliant-research-peptide-supplier",
    category: "Guide",
    date: "September 25, 2026",
    readTime: "6 min read",
    title: "What to Check in a Research Peptide Supplier",
    excerpt:
      "Five editorial checks for a research peptide supplier’s documentation and claims; they do not certify compliance.",
    image: "lcms",
  },
];

function CardMeta({ a }: { a: CardArticle }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[color:var(--color-muted)]">
      <span className="kicker text-[color:var(--color-accent)]">{a.category}</span>
      <span aria-hidden>·</span>
      <span>{a.readTime}</span>
    </div>
  );
}

function ArticleCard({ a, sizes }: { a: CardArticle; sizes: string }) {
  const img = images[a.image];
  return (
    <article className="group flex flex-col">
      <Link href={`/${a.slug}`} className="block overflow-hidden bg-[color:var(--color-paper-deep)] aspect-[16/10] mb-4">
        <Image
          src={img.src}
          width={img.width}
          height={img.height}
          alt={img.alt}
          sizes={sizes}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      {a.imageLabel && <p className="-mt-2 mb-4 text-xs text-[color:var(--color-muted)]">{a.imageLabel}</p>}
      <CardMeta a={a} />
      <Link href={`/${a.slug}`} className="mt-2 flex-1">
        <h3 className="font-serif text-[1.3rem] leading-[1.25] font-semibold text-[color:var(--color-ink)] group-hover:text-[color:var(--color-accent)] transition-colors">
          {a.title}
        </h3>
        <p className="mt-2 text-[0.975rem] leading-relaxed text-[color:var(--color-muted)]">{a.excerpt}</p>
      </Link>
      <div className="mt-3 text-xs text-[color:var(--color-muted)]">{a.date}</div>
    </article>
  );
}


export default function Home() {
  const lead = images[featuredArticle.image];
  const [second, third, ...rest] = industryArticles;
  return (
    <>
      <Nav />

      <main className="max-w-6xl mx-auto px-5 sm:px-6 pt-6 sm:pt-10 pb-6">
        {/* Publication introduction */}
        <div className="flex items-center justify-between border-b-2 border-[color:var(--color-ink)] pb-2 mb-8 text-xs text-[color:var(--color-muted)]">
          <span className="kicker">Research · Science · Industry</span>
        </div>

        <section aria-labelledby="publication-title" className="max-w-[48rem] mb-8 sm:mb-10">
          <h1 id="publication-title" className="font-serif font-semibold text-[color:var(--color-ink)] text-[2.5rem] sm:text-[3.5rem] lg:text-[4rem] leading-[1.1] tracking-[-0.025em]">
            The Peptide Digest
          </h1>
          <p className="mt-4 font-serif text-[1.2rem] sm:text-[1.4rem] leading-relaxed text-[color:var(--color-body)]">
            Peptide research, scientific progress and industry news, explained clearly.
          </p>
          <p className="mt-3 text-[1rem] sm:text-[1.05rem] leading-relaxed text-[color:var(--color-muted)]">
            Explore new findings, understand the evidence and follow the developments shaping peptide science.
          </p>
          <nav aria-label="Start here" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-relaxed text-[color:var(--color-link)]">
            <Link href="/what-are-peptides" className="underline underline-offset-4">What are peptides?</Link>
            <Link href="/how-to-read-peptide-coa" className="underline underline-offset-4">How to read a COA</Link>
            <Link href="/peptide-calculator" className="underline underline-offset-4">Peptide calculator</Link>
          </nav>
        </section>

        <IQONPartner vial="nad" />

        <SectionLabel label="Latest reporting" id="latest" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12 mb-12">
          {latestArticles.map((a) => (
            <ArticleCard key={a.slug} a={a} sizes="(max-width: 768px) 100vw, 540px" />
          ))}
        </div>

        {/* Top story + two secondary stories */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 mb-12 border-b border-[color:var(--color-rule)]">
          <article className="lg:col-span-8 group">
            <Link href={`/${featuredArticle.slug}`} className="block">
              <figure>
                <div className="overflow-hidden bg-[color:var(--color-paper-deep)] aspect-[16/10] -mx-5 sm:mx-0">
                  <Image
                    src={lead.src}
                    width={lead.width}
                    height={lead.height}
                    alt={lead.alt}
                    preload
                    sizes="(max-width: 1024px) 100vw, 740px"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[color:var(--color-muted)]">
                  {lead.caption} <span className="credit">Photo: {"credit" in lead && lead.credit ? lead.credit.replace(/^Photo: /, "") : `${lead.photographer} / Unsplash`}</span>
                </figcaption>
              </figure>
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[color:var(--color-muted)]">
              <span className="kicker text-[color:var(--color-accent)]">{featuredArticle.category}</span>
              <span aria-hidden>·</span>
              <span>{featuredArticle.date}</span>
              <span aria-hidden>·</span>
              <span>{featuredArticle.readTime}</span>
            </div>
            <Link href={`/${featuredArticle.slug}`}>
              <h2 className="mt-3 font-serif font-bold text-[color:var(--color-ink)] text-[2rem] sm:text-[2.6rem] lg:text-[2.9rem] leading-[1.08] tracking-[-0.015em] group-hover:text-[color:var(--color-accent)] transition-colors">
                {featuredArticle.title}
              </h2>
            </Link>
            <p className="mt-4 font-serif text-[1.15rem] sm:text-[1.25rem] leading-[1.5] text-[color:var(--color-muted)] max-w-[40rem]">
              {featuredArticle.excerpt}
            </p>
            <Link
              href={`/${featuredArticle.slug}`}
              className="inline-flex items-center mt-5 text-sm font-semibold text-[color:var(--color-ink)] border-b border-[color:var(--color-ink)] pb-0.5 hover:text-[color:var(--color-accent)] hover:border-[color:var(--color-accent)] transition-colors"
            >
              Read full article →
            </Link>
          </article>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-10 lg:border-l lg:border-[color:var(--color-rule)] lg:pl-10">
            <ArticleCard a={second} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px" />
            <ArticleCard a={third} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px" />
          </div>
        </section>

        {/* Industry section */}
        <SectionLabel label="Industry" id="industry" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-4">
          {rest.map((a) => (
            <ArticleCard key={a.slug} a={a} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px" />
          ))}
        </div>

        {/* Regulatory section */}
        <SectionLabel label="Regulatory" id="regulatory" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12 mb-4">
          {regulatoryArticles.map((a) => (
            <ArticleCard key={a.slug} a={a} sizes="(max-width: 768px) 100vw, 540px" />
          ))}
        </div>

        {/* Partner block 2 */}
        <IQONPartner vial="glutathione" />

        {/* About */}
        <div id="about" className="scroll-mt-20 border-t border-[color:var(--color-rule)] pt-10 max-w-[42rem]">
          <h2 className="font-serif text-2xl font-semibold text-[color:var(--color-ink)] mb-3">About The Peptide Digest</h2>
          <p className="text-[color:var(--color-body)] text-[1.05rem] leading-relaxed">
            The Peptide Digest is a publication covering peptide research, scientific progress and industry news. We explain new findings and the evidence behind them, alongside the regulatory and market developments shaping peptide science.
          </p>
          <p className="text-[color:var(--color-muted)] text-xs mt-3">
            Content is for informational purposes only. Nothing here constitutes medical advice or an endorsement of any product.
          </p>
          <Link href="/editorial-standards" className="inline-block mt-4 text-sm text-[color:var(--color-link)] underline underline-offset-4">Editorial standards</Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
