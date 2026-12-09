import type { NewsroomStory } from "@/components/NewsroomArticle";

export const story: NewsroomStory = {
  "slug": "glp1-drugs-fracture-risk-older-adults-study",
  "title": "Starting a GLP-1 drug was linked to fewer fractures in adults over 50",
  "description": "In 298,441 matched pairs, starting a GLP-1 drug went with a 20% lower two-year fracture hazard. What the stricter checks add and what records cannot show.",
  "date": "2026-12-09T07:50:00-05:00",
  "type": "NewsArticle",
  "category": "Clinical research",
  "image": "glp1FractureStudy20261208",
  "notice": "This article reports an observational study of prescription medicines. It is not medical advice and not a reason to start, stop or choose any medicine. The research is separate from IQON Labs and its catalog.",
  "lead": "Adults aged 50 to 90 who started a GLP-1 receptor agonist had about a 20% lower hazard of a fragility fracture over the next two years than closely matched adults who did not, in a study of 298,441 matched pairs published on December 2 in Diabetes, Obesity and Metabolism. The result eases a common worry that these diabetes and weight-loss medicines weaken bones, although the design can show an association, not that the drugs protect the skeleton.[1]",
  "sections": [
    {
      "title": "Why bones were the worry",
      "id": "why-bones-were-the-worry",
      "paragraphs": [
        "Weight loss is good for metabolism and usually bad for bones. Less body weight means less mechanical load on the skeleton and faster bone turnover. That pattern typically raises fracture risk, especially when the loss is large and rapid. GLP-1 receptor agonists such as semaglutide and tirzepatide can produce that kind of weight loss, and about 12% of US adults reported having used one by 2024.[1]",
        "There was also a reason to expect the opposite. GLP-1 receptors sit on bone marrow stromal cells and on the precursors of osteoblasts, the cells that build bone, and preclinical studies have found that these drugs promote bone formation in cell cultures and in animals. Clinical studies of bone turnover and bone mineral density have pointed in different directions, which left the net effect on the skeleton an open question.[1]",
        "For older adults the question is not academic. Fragility fractures, breaks from minor falls or other low-energy injuries, affect more than 1.5 million Americans each year, and one-year mortality after a hip fracture has been reported as high as 36%.[1][2]"
      ]
    },
    {
      "title": "How the study was built",
      "id": "how-the-study-was-built",
      "paragraphs": [
        "The team, led from the Department of Orthopaedic Surgery at the University of California, Los Angeles, used the TriNetX Research Network, de-identified health records from participating health care organizations. They identified adults aged 50 to 90 whose first recorded prescription for tirzepatide, semaglutide, liraglutide or dulaglutide came between January 2015 and December 2023.[1]",
        "Each person starting a drug was paired with someone who had not started one on the same date, in the same age category, of the same sex and with recorded medical care in the previous year. Pairs were excluded if either person already had a fragility fracture or a condition that affects bone, including osteoporosis, osteopenia, vitamin D deficiency, bone-active medication, chronic corticosteroid use, hormone replacement therapy, advanced kidney disease or type 1 diabetes.[1]",
        "The outcome was a first fragility fracture of the hip or femur, spine, ribs, wrist end of the radius or upper arm within two years, counted from diagnosis codes, with fractures recorded alongside same-day high-energy trauma left out.[1]",
        "Matching on a few traits leaves many other differences, so the authors added a propensity score, an estimate of how likely each person was to start the drug given recorded factors such as age, blood sugar, frailty, falls, kidney disease and other diabetes medicines. Overlap weighting then gives the most weight to people who could plausibly have gone either way, so the comparison concentrates where the two groups closely resemble each other. After weighting, the largest remaining standardized difference between the groups on any measured factor was 0.004, which is very close balance.[1]",
        "Results are reported as hazard ratios. A hazard ratio compares how often fractures happened over time in one group with the other; 0.80 means the rate was about 20% lower. It is a relative measure, not the chance that any one person breaks a bone.[1]"
      ]
    },
    {
      "title": "What the main analysis found",
      "id": "main-findings",
      "paragraphs": [
        "Starting a GLP-1 drug was associated with a lower two-year fracture hazard, with a hazard ratio of 0.80 (95% confidence interval 0.77 to 0.84). The estimate at one year was also 0.80. Removing controls from the analysis once they started a GLP-1 drug themselves left the two-year figure unchanged.[1]",
        "By molecule, the two-year hazard ratios were 0.64 for tirzepatide, 0.78 for semaglutide, 0.84 for liraglutide and 0.85 for dulaglutide. That spread looks like a ranking, but the formal test for differences between molecules was not statistically significant (p = 0.057), so the authors did not treat it as evidence that one drug is better for bones than another. People with and without type 2 diabetes showed similar associations, with hazard ratios of 0.82 and 0.77.[1]",
        "Across fracture sites, the estimates were lower for hip or femur (0.74), spine (0.87), ribs (0.76) and the wrist end of the radius (0.66). The upper-arm estimate, 0.94, was not statistically significant. The authors caution against reading a site-specific mechanism into these figures, because coding, event counts and trauma classification differ by site, but they note that no increase appeared at the hip or spine, fractures with serious consequences.[1]"
      ]
    },
    {
      "title": "Two stricter tests and what they changed",
      "id": "stricter-tests",
      "paragraphs": [
        "Comparing people who start a drug with people who start nothing can flatter the drug, because the two groups may differ in ways the records do not capture. An active comparator analysis guards against that by comparing two groups who both started a treatment. Here, among people with type 2 diabetes, the comparison group started a DPP-4 inhibitor, another class of diabetes tablet.[1]",
        "The association held. The two-year hazard ratio was 0.76 (0.72 to 0.79), and here the paper gives absolute risks: 1.93% of GLP-1 starters and 2.54% of DPP-4 inhibitor starters had a fragility fracture within two years, a difference of 0.61 percentage points, or about six fewer fractures for every 1,000 people over that period.[1]",
        "The second test pulled the other way. A landmark analysis starts the clock later, here only after a person had filled four prescriptions of the same drug and was still alive and fracture-free, to ask what happens among people who actually stayed on treatment. In 66,085 such pairs the hazard ratio was 0.91 (0.81 to 1.02), which is weaker and not statistically significant. The authors note that this analysis addresses a different question from the first-prescription analysis and say the result leaves the effect of sustained use uncertain.[1]",
        "The authors also calculated E values, a gauge of how strongly an unmeasured factor would need to be linked to both the drug and fractures to explain a result away. The smaller the number, the less hidden confounding it would take. The figure was 1.80 for the main estimate, 1.98 for the DPP-4 inhibitor comparison and 1.43 for the landmark estimate.[1]"
      ]
    },
    {
      "title": "What the records could not see",
      "id": "limits",
      "paragraphs": [
        "The biggest gap is weight itself. Body mass index and weight change over time were not available in the study files, so the analysis cannot say how much weight people lost or whether bone outcomes tracked it. Bone density, physical activity, nutrition, socioeconomic factors and nonprescription medicines were also missing, blood sugar results were incomplete, and fractures were identified from diagnosis codes that can be wrong. Follow-up stopped at two years.[1]",
        "The authors are explicit that the findings do not establish that GLP-1 drugs prevent fractures and do not support changing how fracture risk is assessed or osteoporosis is managed. The work was supported by National Institutes of Health training and data-infrastructure grants. One author reports owning stock in Eli Lilly, which makes tirzepatide and dulaglutide, and another reports consulting fees from Zimmer Biomet.[1]"
      ]
    },
    {
      "title": "Where earlier evidence pointed",
      "id": "earlier-evidence",
      "paragraphs": [
        "The new result sits in a field that has not agreed with itself. In July 2026 a largely overlapping UCLA-led team compared GLP-1 drug starters with DPP-4 inhibitor starters among 66,803 matched pairs of adults with type 2 diabetes and found a three-year hazard ratio of 0.79. A separate analysis in that paper compared GLP-1 drug starters with matched adults who did not start one. At three years it found a lower hazard among people with type 2 diabetes (hazard ratio 0.91) but a 13% higher hazard among people without diabetes (hazard ratio 1.13, 95% CI 1.04 to 1.23).[2] The December study, with a different matching design and a two-year window, found a lower hazard in people without diabetes (hazard ratio 0.77).[1] The two studies, from largely overlapping teams, disagree for people without diabetes, and that question remains open.",
        "Randomized evidence on bone density adds a practical detail. In a Copenhagen trial of 195 adults with obesity and without diabetes, all of whom first lost weight on a low-calorie diet, a year of liraglutide alone reduced hip and spine bone mineral density more than exercise alone despite similar weight loss, and lowered hip density compared with placebo. Liraglutide combined with exercise produced the most weight loss and kept hip and spine density unchanged compared with placebo.[3] We covered a related result on lean tissue in our report on [resistance exercise during tirzepatide treatment](/tirzepatide-resistance-exercise-lean-mass-strength-trial).",
        "A 2026 meta-analysis of 60 studies covering more than 1.25 million people found no effect of GLP-1 drugs on bone density or fractures when the most adjusted estimates were used. A lower rate of spinal fractures in crude pooled data disappeared after adjustment. The reviewers also note that none of the included studies had a bone outcome as its main endpoint, so none was designed or powered to detect a change in fractures.[4]"
      ]
    },
    {
      "title": "What would settle the question",
      "id": "what-would-settle-it",
      "paragraphs": [
        "Taken together, the evidence is most reassuring for people with type 2 diabetes, where both UCLA-led studies found fewer fractures.[1][2] Pooled studies have not found the rise in fractures that weight loss alone would predict, and this large cohort found fewer fractures in both its main and its active-comparator analyses.[1][4] The open questions are sharper than before: whether the signal holds with sustained treatment, whether it holds for people without diabetes, and how much of it depends on weight loss and exercise rather than on the drugs themselves.",
        "Those answers need data this study did not have, including weight change and bone density, and trials that make fractures or bone strength a primary endpoint. Total hip bone density is already a qualified FDA surrogate endpoint in some osteoporosis drug trials, as our report on the [EB613 phase 3 plans](/eb613-oral-osteoporosis-phase-3-bone-density) explains. For how semaglutide, tirzepatide and related medicines differ in the hormone pathways they target, see our guide to [how weight-loss peptides differ](/weight-loss-peptides-how-compounds-differ)."
      ]
    }
  ],
  "faqs": [],
  "sources": [
    {
      "id": 1,
      "url": "https://doi.org/10.1111/dom.71594",
      "title": "Wiener, Hamad and colleagues, GLP-1 Receptor Agonist Initiation and Fragility Fracture Risk: A Risk-Set Matched and Overlap-Weighted Study, Diabetes, Obesity and Metabolism (first published 2 December 2026)",
      "doi": "10.1111/dom.71594"
    },
    {
      "id": 2,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13401206/",
      "title": "Hamad and colleagues, JAMA Network Open (2026): GLP-1 receptor agonist versus DPP-4 inhibitor initiation and fragility fractures in type 2 diabetes",
      "doi": "10.1001/jamanetworkopen.2026.25141"
    },
    {
      "id": 3,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11200146/",
      "title": "Jensen and colleagues, JAMA Network Open (2024): bone density after exercise, liraglutide or both, secondary analysis of a randomized trial",
      "doi": "10.1001/jamanetworkopen.2024.16775"
    },
    {
      "id": 4,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13615104/",
      "title": "Beaudart and colleagues, Drugs (2026): systematic review and meta-analysis of GLP-1 receptor agonists and musculoskeletal outcomes",
      "doi": "10.1007/s40265-026-02365-3"
    }
  ],
  "related": [
    {
      "url": "/tirzepatide-resistance-exercise-lean-mass-strength-trial",
      "title": "Tirzepatide trial: resistance exercise improved strength while limiting lean tissue loss"
    },
    {
      "url": "/eb613-oral-osteoporosis-phase-3-bone-density",
      "title": "EB613 phase 3 plans put bone density at the center of an oral osteoporosis trial"
    },
    {
      "url": "/weight-loss-peptides-how-compounds-differ",
      "title": "Weight loss peptides: how the compounds differ"
    }
  ]
};
