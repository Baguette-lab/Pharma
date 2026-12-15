// Source-derived study content and separately labeled explanatory context.
const D = [
  [
    "0",
    "1",
    "Chemotherapy basics",
    "Cytotoxic chemotherapy",
    "Targets rapidly dividing cells, including healthy cells; narrow therapeutic margin",
    "Cancer treatment, often in combinations",
    "Resistance, marrow suppression, mucositis, alopecia",
    "Cytotoxic is not synonymous with cancer-selective; dosing often uses body surface area."
  ],
  [
    "0",
    "1",
    "Dose-limiting toxicity",
    "Neutropenia, thrombocytopenia, anemia",
    "Damage to rapidly dividing marrow cells",
    "Monitor Complete blood count (CBC) and neutrophils",
    "Infection, bleeding, fatigue",
    "Nadir = lowest blood cell count after treatment. Fever with neutropenia is urgent."
  ],
  [
    "0",
    "1",
    "Folate antagonists",
    "Methotrexate, pemetrexed, raltitrexed",
    "Disrupt folate-dependent nucleotide synthesis (S phase)",
    "Solid tumors and hematologic cancers; varies by drug",
    "Marrow suppression, methotrexate pneumonitis and liver injury",
    "Leucovorin rescue is protocol-dependent, particularly after high-dose methotrexate."
  ],
  [
    "0",
    "1",
    "Purine antagonists",
    "Cladribine, fludarabine, mercaptopurine, thioguanine",
    "Disrupt purine-dependent Deoxyribonucleic acid (DNA)/Ribonucleic acid (RNA) synthesis (S phase)",
    "Leukemia and lymphoma",
    "Myelosuppression",
    "Think A/G: adenine and guanine are purines."
  ],
  [
    "0",
    "1",
    "Pyrimidine antagonists",
    "Capecitabine, cytarabine, fluorouracil, gemcitabine",
    "Disrupt pyrimidine pathways and Deoxyribonucleic acid (DNA)/Ribonucleic acid (RNA) synthesis (S phase)",
    "Various solid and blood cancers",
    "Gastrointestinal (GI) toxicity and marrow suppression",
    "Capecitabine is an oral prodrug of Fluorouracil (5-FU); routes vary by product."
  ],
  [
    "0",
    "2",
    "Vinca alkaloids",
    "Vincristine, vinblastine, vinorelbine",
    "Prevent microtubule assembly and mitotic spindle function (M phase)",
    "Solid and hematological cancers",
    "Vincristine: prominent neuropathy; vesicant injury",
    "Vincristine must never be administered intrathecally. Extravasation is drug-specific; follow institutional protocol."
  ],
  [
    "0",
    "2",
    "Taxanes",
    "Paclitaxel, docetaxel",
    "Stabilize microtubules and prevent their disassembly (late G2/M)",
    "Solid tumors",
    "Infusion hypersensitivity, neuropathy, marrow suppression",
    "Vincas prevent assembly; taxanes prevent disassembly. Both arrest mitosis."
  ],
  [
    "0",
    "2",
    "Topoisomerase II inhibitors",
    "Etoposide, teniposide",
    "Interfere with Deoxyribonucleic acid (DNA) strand rejoining by topoisomerase II (late S/G2)",
    "Testicular cancer and other malignancies",
    "Myelosuppression, infusion hypotension",
    "Monitor blood pressure during etoposide infusion."
  ],
  [
    "0",
    "2",
    "Topoisomerase I inhibitors",
    "Irinotecan, topotecan",
    "Trap Deoxyribonucleic acid (DNA)–topoisomerase I complex (S phase)",
    "Colorectal, ovarian or small-cell lung cancers depending on drug",
    "Irinotecan diarrhea; marrow suppression",
    "Early irinotecan diarrhea can be cholinergic; late diarrhea is a separate serious toxicity."
  ],
  [
    "0",
    "2",
    "Antineoplastic enzymes",
    "Pegaspargase, asparaginase",
    "Deplete circulating asparagine required by susceptible lymphoblasts",
    "Acute lymphoblastic leukemia",
    "Hypersensitivity, pancreatitis, hyperglycemia",
    "The guide associates this with G1; monitor pancreatic function and infusion reactions."
  ],
  [
    "0",
    "2",
    "Alkylating and platinum agents",
    "Cyclophosphamide, chlorambucil, ifosfamide, melphalan, carmustine, lomustine, streptozocin, busulfan, carboplatin, cisplatin, dacarbazine, oxaliplatin, procarbazine, temozolomide",
    "Damage Deoxyribonucleic acid (DNA) through alkylation or alkylation-like crosslinking; not phase-specific",
    "Solid and circulating cancers",
    "Cyclophosphamide cystitis; cisplatin renal and auditory toxicity; busulfan lung fibrosis",
    "Remember bladder–cyclophosphamide, ears–cisplatin, lungs–busulfan."
  ],
  [
    "0",
    "2",
    "Anthracyclines",
    "Daunorubicin, doxorubicin, epirubicin, idarubicin",
    "Deoxyribonucleic acid (DNA) intercalation, topoisomerase II inhibition and free radical injury",
    "Solid tumors and hematological cancers",
    "Cardiomyopathy, marrow suppression",
    "Dexrazoxane can protect the heart in selected protocols."
  ],
  [
    "0",
    "2",
    "Other cytotoxic antibiotics",
    "Bleomycin, dactinomycin, mitomycin, mitoxantrone",
    "Deoxyribonucleic acid (DNA) damage through different mechanisms",
    "Various malignancies",
    "Bleomycin pulmonary toxicity",
    "Bleomycin is a phase-specific exception, mainly G2."
  ],
  [
    "0",
    "3",
    "Selective estrogen receptor modulators (SERMs)",
    "Tamoxifen, toremifene",
    "Modulate estrogen receptors; block estrogen action in breast tissue",
    "Estrogen receptor-positive (ER-positive) breast cancer",
    "Thromboembolism, hot flashes; tamoxifen endometrial risk",
    "Selective estrogen receptor modulator (SERM) acts at receptor; aromatase inhibitor acts at hormone production."
  ],
  [
    "0",
    "3",
    "Aromatase inhibitors",
    "Anastrozole, exemestane, letrozole",
    "Inhibit aromatase and decrease estrogen production",
    "Hormone-sensitive breast cancer",
    "Bone loss, hot flashes, joint symptoms",
    "The guide mislabels these as Selective estrogen receptor modulators (SERMs); they are aromatase inhibitors."
  ],
  [
    "0",
    "3",
    "Prostate hormonal therapy",
    "Bicalutamide, flutamide, estramustine",
    "Interfere with androgen signaling (mechanism varies)",
    "Prostate cancer",
    "Sexual dysfunction, fatigue; drug-specific effects",
    "Hormonal treatments are not conventional cytotoxic chemotherapy."
  ],
  [
    "0",
    "3",
    "Targeted therapy",
    "Imatinib, vorinostat",
    "Imatinib inhibits tyrosine kinases; vorinostat inhibits histone deacetylase",
    "Selected cancers with relevant targets",
    "Drug-specific toxicity",
    "Targeted does not mean free of adverse effects."
  ],
  [
    "0",
    "3",
    "Immunotherapy and chimeric antigen receptor T-cell therapy (CAR-T)",
    "Monoclonal antibodies, interferons, Interleukin-2 (IL-2), Chimeric antigen receptor T-cell therapy (CAR-T) cells",
    "Recruit or modify immune responses; Chimeric antigen receptor T-cell therapy (CAR-T) reprograms patient T cells",
    "Selected malignancies",
    "Immune-mediated adverse events, cytokine release syndrome with Chimeric antigen receptor T-cell therapy (CAR-T)",
    "Chimeric antigen receptor T-cell therapy (CAR-T) workflow: collect → modify → expand → infuse."
  ],
  [
    "0",
    "3",
    "Tumor lysis syndrome",
    "Allopurinol, rasburicase",
    "Allopurinol limits new uric acid formation; rasburicase breaks down existing uric acid",
    "Prevention/management of hyperuricemia in Tumor lysis syndrome (TLS)",
    "High potassium, phosphate, uric acid; low calcium",
    "Rapid cell breakdown can overwhelm renal clearance; urgent electrolyte monitoring."
  ],
  [
    "0",
    "3",
    "Supportive drugs",
    "Leucovorin, dexrazoxane, filgrastim",
    "Folate rescue, cardioprotection, neutrophil production respectively",
    "Reduce selected chemotherapy complications",
    "Drug-specific adverse effects",
    "Supportive therapy protects normal tissues; it is not conventional chemotherapy."
  ],
  [
    "0",
    "3",
    "Oncology nursing",
    "Complete blood count (CBC), renal/liver tests, electrolytes, Intravenous (IV) site",
    "Recognize infection, bleeding and extravasation early",
    "Before and during treatment",
    "Febrile neutropenia, mucositis, dehydration",
    "Report fever or infection promptly; Intravenous (IV) extravasation requires a drug-specific protocol. Never memorize one antidote for every class."
  ],
  [
    "1",
    "1",
    "Ophthalmic routes",
    "Topical, periocular, intracameral, intravitreal",
    "Local delivery bypasses limitations of the blood–eye barrier",
    "Eye disorders",
    "Contamination and systemic absorption can occur",
    "Topical drops enter via ocular surface; intraocular routes require specialists."
  ],
  [
    "1",
    "1",
    "Glaucoma and intraocular pressure (IOP)",
    "Open-angle and angle-closure",
    "Impaired aqueous drainage can raise Intraocular pressure (IOP) and damage optic nerve",
    "Lowering Intraocular pressure (IOP) protects optic nerve",
    "Vision loss",
    "Open angle = drainage resistance; closed angle = iris obstructs drainage. Acute painful red eye with halos is urgent."
  ],
  [
    "1",
    "1",
    "Direct miotics",
    "Pilocarpine, carbachol",
    "Cholinergic agonism constricts pupil and improves trabecular outflow",
    "Selected glaucoma indications",
    "Blurred vision, accommodative effects",
    "Miosis = small pupil; mydriasis = large pupil."
  ],
  [
    "1",
    "1",
    "Indirect miotics",
    "Physostigmine",
    "Inhibits acetylcholinesterase, increasing acetylcholine",
    "Historical/selected ophthalmic uses",
    "Blurred vision, accommodation effects",
    "Direct agonist activates receptors; indirect prolongs endogenous Acetylcholine (ACh)."
  ],
  [
    "1",
    "1",
    "Alpha-2 agonists",
    "Apraclonidine, brimonidine",
    "Decrease aqueous production and can improve outflow",
    "Open-angle glaucoma, ocular hypertension",
    "Dry mouth, fatigue, allergy, hypotension",
    "Do not equate alpha-2 glaucoma drugs with general pupil-dilating agents."
  ],
  [
    "1",
    "1",
    "Ophthalmic beta blockers",
    "Timolol, betaxolol",
    "Block ciliary beta receptors, decreasing aqueous formation",
    "Glaucoma and ocular hypertension",
    "Bradycardia, bronchospasm, hypotension",
    "Topical timolol may still cause systemic effects; betaxolol is relatively beta-1 selective."
  ],
  [
    "1",
    "1",
    "Carbonic anhydrase inhibitors",
    "Acetazolamide, methazolamide, dorzolamide, brinzolamide, Simbrinza",
    "Reduce bicarbonate-dependent aqueous production",
    "Glaucoma, ocular hypertension",
    "Sulfonamide-related reactions, drug-specific systemic effects",
    "Simbrinza combines brinzolamide and brimonidine."
  ],
  [
    "1",
    "1",
    "Osmotic agents",
    "Mannitol, glycerin",
    "Osmotic gradient draws water from vitreous",
    "Selected acute elevated Intraocular pressure (IOP) situations",
    "Fluid/electrolyte disturbances",
    "Not equivalent to drops that reduce aqueous production."
  ],
  [
    "1",
    "1",
    "Prostaglandin analogues",
    "Latanoprost, bimatoprost, travoprost",
    "Increase aqueous outflow, especially uveoscleral",
    "Glaucoma; commonly first-line",
    "Iris pigmentation, eyelash growth, irritation",
    "Often once daily in evening; specific product instructions apply."
  ],
  [
    "1",
    "1",
    "Local ophthalmic anesthetics",
    "Tetracaine, lidocaine, proparacaine",
    "Block voltage-gated sodium channels, preventing nerve conduction",
    "Tonometry and minor procedures",
    "Corneal toxicity with misuse",
    "Short duration; not routine self-administration."
  ],
  [
    "1",
    "2",
    "Allergy drugs",
    "Cromolyn, olopatadine",
    "Cromolyn stabilizes mast cells; olopatadine blocks Histamine type 1 receptor (H1) and has mast-cell effects",
    "Allergic conjunctivitis",
    "Local irritation",
    "Histamine mediates itch; mast cells release inflammatory mediators."
  ],
  [
    "1",
    "2",
    "Ophthalmic corticosteroids",
    "Betamethasone, dexamethasone, fluorometholone, hydrocortisone, prednisolone",
    "Suppress inflammatory signaling",
    "Selected anterior segment inflammation",
    "Raised Intraocular pressure (IOP), infection risk, delayed healing",
    "Steroids are not interchangeable with antibiotics; specialist monitoring is important."
  ],
  [
    "1",
    "2",
    "Ophthalmic nonsteroidal anti-inflammatory drugs (NSAIDs)",
    "Flurbiprofen, suprofen, diclofenac, ketorolac",
    "Inhibit cyclooxygenase and prostaglandin synthesis",
    "Selected post-op inflammation and allergy symptoms",
    "Stinging, corneal complications",
    "Diclofenac is associated with post-cataract inflammation in the guide."
  ],
  [
    "1",
    "2",
    "Ophthalmic antibiotics",
    "Sulfacetamide, erythromycin, gentamicin, tobramycin, moxifloxacin, neomycin",
    "Inhibit susceptible bacterial growth via different mechanisms",
    "Bacterial eye infection depending on organism and indication",
    "Local irritation, allergy",
    "Moxifloxacin is a fluoroquinolone, not an aminoglycoside; neonatal prophylaxis depends on local policy."
  ],
  [
    "1",
    "2",
    "Ophthalmic antivirals",
    "Idoxuridine, trifluridine, vidarabine",
    "Inhibit viral Deoxyribonucleic acid (DNA) replication",
    "Herpes simplex virus (HSV) eye infection; some agents historical",
    "Local epithelial toxicity",
    "Herpes simplex virus (HSV) keratitis requires medical assessment."
  ],
  [
    "1",
    "2",
    "Antifungal and photodynamic agents",
    "Natamycin, verteporfin",
    "Natamycin targets fungal membranes; verteporfin is a light-activated photosensitizer",
    "Natamycin: fungal keratitis; verteporfin: selected neovascular eye disorders",
    "Drug-specific local reactions and photosensitivity",
    "Verteporfin is not an antifungal despite its placement in the guide."
  ],
  [
    "1",
    "2",
    "Eye drop technique",
    "Conjunctival sac, punctal occlusion",
    "Deliver drop without touching bottle tip; reduce nasolacrimal drainage",
    "Safe topical administration",
    "Contamination, systemic absorption",
    "Guide: gently press inner canthus for one minute; follow product instructions for shaking and contact lenses."
  ],
  [
    "2",
    "1",
    "Bulk-forming laxatives",
    "Psyllium, methylcellulose",
    "Retain water and increase stool bulk to stimulate movement",
    "Constipation",
    "Bloating, obstruction if insufficient fluid",
    "Fiber requires adequate fluid; do not use in suspected obstruction."
  ],
  [
    "2",
    "1",
    "Emollients and lubricants",
    "Docusate sodium, mineral oil",
    "Docusate reduces stool surface tension; mineral oil lubricates",
    "Reduce straining in selected constipation cases",
    "Drug-specific Gastrointestinal (GI) effects",
    "These are not identical mechanisms; mineral oil has aspiration risk."
  ],
  [
    "2",
    "1",
    "Hyperosmotic laxatives",
    "Glycerin, lactulose, polyethylene glycol (PEG 3350)",
    "Retain water in bowel to soften stool and promote movement",
    "Constipation; specific Polyethylene glycol (PEG) formulations for bowel preparation",
    "Diarrhea, dehydration, electrolyte changes",
    "Lactulose also lowers ammonia absorption in hepatic encephalopathy."
  ],
  [
    "2",
    "1",
    "Stimulant laxatives",
    "Senna, bisacodyl",
    "Stimulate intestinal motility and secretion",
    "Constipation",
    "Cramping, diarrhea, electrolyte loss with misuse",
    "Avoid overuse; long-term plans are individualized."
  ],
  [
    "2",
    "1",
    "Laxative nursing",
    "Bowel history, hydration, diet, activity",
    "Assess underlying cause and response",
    "Constipation management",
    "Obstruction, overuse",
    "Check pain, distension, stool pattern and hydration before treating."
  ],
  [
    "2",
    "1",
    "Adsorbent antidiarrheals",
    "Bismuth subsalicylate, activated charcoal, cholestyramine, polycarbophil, aluminum hydroxide",
    "Bind substances or protect mucosa; mechanisms differ",
    "Selected diarrhea or other Gastrointestinal (GI) uses",
    "Bismuth: dark tongue/stool, salicylate effects",
    "Avoid salicylate use in children/teens with viral illness; adsorbents can affect absorption of other medicines."
  ],
  [
    "2",
    "1",
    "Anticholinergic antidiarrheals",
    "Atropine, hyoscyamine",
    "Reduce muscarinic signaling and Gastrointestinal (GI) motility",
    "Selected Gastrointestinal (GI) spasm/diarrhea contexts",
    "Dry mouth, urinary retention, tachycardia",
    "Antimuscarinic = less secretions, less motility; do not memorize bradycardia as the usual effect."
  ],
  [
    "2",
    "1",
    "Opioid antidiarrheals",
    "Loperamide, codeine, diphenoxylate",
    "Activate opioid receptors to slow intestinal transit",
    "Selected noninfectious diarrhea",
    "Constipation; high-dose loperamide can cause serious cardiac toxicity",
    "Fever or bloody stool requires evaluation; hydration is a priority."
  ],
  [
    "2",
    "1",
    "Probiotics",
    "Lactobacillus acidophilus, Lactobacillus GG, Saccharomyces boulardii",
    "Modify gut flora; effects depend on strain",
    "Selected antibiotic-associated diarrhea prevention",
    "Gastrointestinal (GI) symptoms; infection risk in vulnerable people",
    "Not a replacement for fluid/electrolyte replacement."
  ],
  [
    "2",
    "2",
    "Antidiarrheal nursing",
    "Hydration, stool frequency, fever",
    "Monitor losses and identify concerning causes",
    "Diarrhea",
    "Dehydration, electrolyte imbalance",
    "Do not suppress suspected invasive infectious diarrhea without assessment; check age and product restrictions."
  ],
  [
    "2",
    "2",
    "Antihistamine antiemetics",
    "Dimenhydrinate, diphenhydramine",
    "Block Histamine type 1 receptor (H1) and have antimuscarinic effects",
    "Motion sickness and nausea",
    "Drowsiness, dry mouth",
    "Avoid alcohol and other sedatives; fall risk."
  ],
  [
    "2",
    "2",
    "Anticholinergic antiemetics",
    "Scopolamine",
    "Blocks muscarinic signaling in vestibular pathways",
    "Motion sickness",
    "Dry mouth, blurred vision, urinary retention",
    "Vestibular input is important in motion-induced nausea."
  ],
  [
    "2",
    "2",
    "Serotonin (5-HT3) receptor antagonists",
    "Ondansetron",
    "Block serotonin 5-hydroxytryptamine type 3 (serotonin) receptors (5-HT3) in gut and central vomiting pathways",
    "Chemotherapy and postoperative nausea/vomiting",
    "Headache, constipation, QT interval (QT) prolongation",
    "Less sedating than many older antiemetics; clinical use in pregnancy/children is individualized."
  ],
  [
    "2",
    "2",
    "Other antiemetic classes",
    "Metoclopramide, aprepitant, dopamine antagonists, cannabinoids",
    "Dopamine type 2 receptor (D2) blockade/prokinetic action or Neurokinin-1 receptor (NK1) blockade; class-dependent",
    "Selected nausea/vomiting contexts",
    "Extrapyramidal symptoms (EPS) with dopamine blockade; drug-specific interactions",
    "Additional examples for the guide's listed classes: aprepitant is Neurokinin-1 receptor (NK1); metoclopramide is prokinetic."
  ],
  [
    "2",
    "2",
    "Antacids",
    "Calcium carbonate, magnesium hydroxide, aluminum hydroxide, sodium bicarbonate",
    "Neutralize acid already present",
    "Short-term acid symptoms",
    "Constipation with aluminum/calcium, diarrhea with magnesium, interactions",
    "Antacids do not shut down acid production; separate interacting drugs per label."
  ],
  [
    "2",
    "2",
    "Histamine type 2 (H2) receptor antagonists",
    "Famotidine, ranitidine",
    "Block histamine Histamine type 2 receptors (H2) on parietal cells",
    "Gastroesophageal reflux disease (GERD) and peptic ulcer disease",
    "Drug-specific effects; renal dose adjustment may be needed",
    "Ranitidine availability/formulations vary; check current local labeling."
  ],
  [
    "2",
    "2",
    "Proton pump inhibitors (PPIs)",
    "Omeprazole, pantoprazole, lansoprazole, esomeprazole",
    "Inhibit gastric H+/K+-ATPase, final step of acid secretion",
    "Gastroesophageal reflux disease (GERD), gastric and duodenal ulcers",
    "Long-term use has risks including low magnesium and fracture association",
    "Most conventional Proton pump inhibitors (PPIs) work best before meals; exact timing varies."
  ],
  [
    "2",
    "2",
    "Mucosal protectant",
    "Sucralfate",
    "Adheres to injured mucosa as protective barrier",
    "Ulcer healing",
    "Constipation, aluminum accumulation in renal impairment",
    "May reduce absorption of other drugs; separate as directed."
  ],
  [
    "3",
    "1",
    "Psychotherapeutic principles",
    "Antipsychotics, anxiolytics, mood stabilizers, antidepressants",
    "Alter neurotransmitter signaling and downstream pathways",
    "Improve functioning and symptoms",
    "Variable response and adherence challenges",
    "Combine medication with appropriate non-drug therapy; not a simple proven chemical-imbalance model."
  ],
  [
    "3",
    "1",
    "First-generation antipsychotics",
    "Chlorpromazine, prochlorperazine, fluphenazine, perphenazine, trifluoperazine, thiothixene, haloperidol, pimozide",
    "Dopamine type 2 receptor (D2) blockade",
    "Psychosis, selected mania and other indications",
    "Extrapyramidal symptoms (EPS), QT interval (QT) prolongation, hypotension",
    "Haloperidol has high Extrapyramidal symptoms (EPS) risk; dependence/withdrawal is not the same as addiction."
  ],
  [
    "3",
    "1",
    "Second-generation antipsychotics",
    "Clozapine, olanzapine, quetiapine, risperidone, aripiprazole, loxapine (classification varies)",
    "Often Dopamine type 2 receptor (D2) and 5-hydroxytryptamine type 2A (serotonin) receptor (5-HT2A) effects; aripiprazole is a Dopamine type 2 receptor (D2) partial agonist",
    "Psychosis, bipolar disorder, other selected indications",
    "Metabolic effects, Extrapyramidal symptoms (EPS), QT interval prolongation risk; clozapine neutropenia",
    "Clozapine requires Absolute neutrophil count (ANC) monitoring; class effects vary. Loxapine often classified as conventional."
  ],
  [
    "3",
    "1",
    "Akathisia (extrapyramidal symptoms)",
    "Antipsychotic-associated Extrapyramidal symptoms (EPS)",
    "Motor restlessness",
    "Recognize adverse reaction",
    "Inability to sit still, distress",
    "Distinguish from anxiety or worsening agitation."
  ],
  [
    "3",
    "1",
    "Tardive dyskinesia",
    "Antipsychotic-associated Extrapyramidal symptoms (EPS)",
    "Delayed involuntary movements after dopamine receptor blockade",
    "Recognize adverse reaction",
    "Lip smacking, chewing, tongue movements",
    "Can persist; report and assess using structured movement monitoring."
  ],
  [
    "3",
    "1",
    "Acute dystonia",
    "Antipsychotic-associated Extrapyramidal symptoms (EPS)",
    "Sudden sustained muscle contraction",
    "Recognize adverse reaction",
    "Painful neck, jaw or eye spasm; laryngeal involvement threatens airway",
    "Urgent clinical assessment; anticholinergic treatment such as benztropine or diphenhydramine may be used by clinicians."
  ],
  [
    "3",
    "1",
    "Neuroleptic malignant syndrome (NMS)",
    "Dopamine-blocking drugs",
    "Severe reaction associated with dopamine disruption",
    "Recognize emergency",
    "High fever, marked rigidity, autonomic instability, elevated CK",
    "Emergency assessment and withdrawal of culprit under clinical care. Rigidity contrasts with serotonin syndrome clonus."
  ],
  [
    "3",
    "1",
    "Antipsychotic nursing",
    "Complete blood count (CBC)/Absolute neutrophil count (ANC), weight, glucose, lipids, Blood pressure (BP), Electrocardiogram (ECG) when indicated",
    "Monitor hematologic, metabolic and motor effects",
    "Medication safety",
    "Falls, abnormal movement, infection",
    "Older adults with dementia have increased mortality risk with antipsychotics; benefits do not automatically outweigh risks."
  ],
  [
    "3",
    "2",
    "Benzodiazepines",
    "Diazepam, lorazepam, clonazepam, alprazolam, oxazepam",
    "Enhance Gamma-aminobutyric acid type A receptor (GABA-A) action",
    "Anxiety, seizures, procedural sedation depending on drug",
    "Sedation, respiratory depression, dependence, falls",
    "Alcohol/opioids increase respiratory risk; withdrawal can be dangerous. Flumazenil is a selective reversal agent with seizure risk."
  ],
  [
    "3",
    "2",
    "Buspirone",
    "Buspirone hydrochloride",
    "Partial agonist at serotonin 5-hydroxytryptamine type 1A (serotonin) receptors (5-HT1A)",
    "Generalized anxiety; scheduled treatment",
    "Dizziness, nausea, headache",
    "Not a rapid Pro re nata (as needed) (PRN) rescue drug; avoid Monoamine oxidase inhibitor (MAOI) combinations per label."
  ],
  [
    "3",
    "2",
    "Lithium",
    "Lithium carbonate, lithium citrate",
    "Modulates intracellular signaling; exact mechanism uncertain",
    "Bipolar disorder acute mania and maintenance",
    "Tremor, hypothyroidism, renal effects, toxicity",
    "Narrow therapeutic index; dehydration, Nonsteroidal anti-inflammatory drugs (NSAIDs), Angiotensin-converting enzyme (ACE) inhibitors and thiazides can raise levels."
  ],
  [
    "3",
    "2",
    "Lithium serum ranges",
    "Lithium level in Milliequivalents per liter (mEq/L)",
    "Guide: 0.6–1.2 maintenance; 1.0–1.5 acute mania; ranges overlap",
    "Interpret with timing, symptoms and protocol",
    "Guide: 1.5–2.5 mild; 2.5–3.5 moderate; above 3.5 severe",
    "Levels are course reference ranges, not universal dosing targets. Symptoms can occur at lower levels. Suspected toxicity needs urgent assessment."
  ],
  [
    "3",
    "2",
    "Tricyclic antidepressants (TCAs)",
    "Amitriptyline, nortriptyline, clomipramine",
    "Inhibit norepinephrine and serotonin reuptake",
    "Depression, neuropathic pain, Obsessive-compulsive disorder (OCD) depending on agent",
    "Anticholinergic effects, sedation, orthostasis, cardiac conduction toxicity",
    "Overdose is an emergency; do not use urine alkalinization as a treatment recipe."
  ],
  [
    "3",
    "2",
    "Monoamine oxidase inhibitors (MAOIs)",
    "Phenelzine, tranylcypromine, selegiline",
    "Inhibit monoamine oxidase, reducing breakdown of monoamines",
    "Selected depression and Parkinson disease uses",
    "Tyramine-related hypertensive crisis, serotonin syndrome with interactions",
    "Avoid high-tyramine foods and interacting medicines; washout depends on specific drugs."
  ],
  [
    "3",
    "3",
    "Monoamine oxidase inhibitor (MAOI) interactions",
    "Aged cheese, fermented foods, cured meats; serotonergic drugs and sympathomimetics",
    "Tyramine accumulation increases catecholamine release",
    "Prevent hypertensive crisis",
    "Severe headache, very high Blood pressure (BP), stroke risk",
    "Food restrictions depend on Monoamine oxidase inhibitor (MAOI) formulation; fluoxetine requires a longer washout before Monoamine oxidase inhibitor (MAOI) than many antidepressants."
  ],
  [
    "3",
    "3",
    "Serotonin syndrome",
    "Serotonergic drug combinations or overdose",
    "Excess serotonin signaling",
    "Recognize emergency",
    "Agitation, sweating, fever, hyperreflexia, clonus",
    "Triad: altered mental status + autonomic dysfunction + neuromuscular excitation."
  ],
  [
    "3",
    "3",
    "Selective serotonin reuptake inhibitors (SSRIs)",
    "Fluoxetine, sertraline, paroxetine, fluvoxamine, citalopram",
    "Inhibit serotonin reuptake",
    "Depression, anxiety, Obsessive-compulsive disorder (OCD) depending on drug",
    "Gastrointestinal (GI) effects, sexual dysfunction, sleep changes, serotonin syndrome",
    "Benefits often take weeks; monitor mood and suicidal thoughts, especially early in younger patients."
  ],
  [
    "3",
    "3",
    "Serotonin and norepinephrine reuptake inhibitors (SNRIs)",
    "Venlafaxine, duloxetine, levomilnacipran, desvenlafaxine",
    "Inhibit serotonin and norepinephrine reuptake",
    "Depression, anxiety or neuropathic pain depending on drug",
    "Gastrointestinal (GI) effects, Blood pressure (BP) elevation, discontinuation symptoms",
    "Serotonin and norepinephrine reuptake inhibitor (SNRI) adds norepinephrine reuptake blockade to serotonin effects."
  ],
  [
    "3",
    "3",
    "Miscellaneous antidepressants",
    "Bupropion, mirtazapine",
    "Bupropion inhibits Norepinephrine (NE)/Dopamine (DA) reuptake; mirtazapine enhances Norepinephrine (NE)/serotonin transmission via receptor antagonism",
    "Depression; bupropion also smoking cessation",
    "Bupropion seizure risk; mirtazapine sedation and weight gain",
    "Different mechanisms from Selective serotonin reuptake inhibitors (SSRIs); avoid assuming all antidepressants share the same risks."
  ],
  [
    "3",
    "3",
    "Antidepressant nursing",
    "Mood, sleep, adherence, interactions",
    "Monitor response and early suicidality",
    "Support long-term recovery",
    "Serotonin syndrome, worsening depression",
    "Do not abruptly stop medications without advice; washout and treatment duration individualized."
  ],
  [
    "3",
    "3",
    "Special populations",
    "Children, older adults, pharmacogenetic variation",
    "Age and individual metabolism affect exposure",
    "Individualize monitoring",
    "Falls, toxicity, Extrapyramidal symptoms (EPS), altered clearance",
    "Avoid blanket assumptions based on ethnicity; use patient-specific factors and relevant pharmacogenetic guidance."
  ]
];
const PAGES = [
  [
    "resources/pages/m1-p1.jpg",
    "resources/pages/m1-p2.jpg",
    "resources/pages/m1-p3.jpg"
  ],
  [
    "resources/pages/m2-p1.jpg",
    "resources/pages/m2-p2.jpg"
  ],
  [
    "resources/pages/m3-p1.jpg",
    "resources/pages/m3-p2.jpg"
  ],
  [
    "resources/pages/m4-p1.jpg",
    "resources/pages/m4-p2.jpg",
    "resources/pages/m4-p3.jpg"
  ]
];
const GLOSS = {
  "SERMs": [
    "Selective estrogen receptor modulators",
    "Drugs that change estrogen receptor activity; tamoxifen blocks estrogen signaling in breast tissue."
  ],
  "SERM": [
    "Selective estrogen receptor modulator",
    "A medicine that acts at estrogen receptors rather than preventing estrogen synthesis."
  ],
  "SSRIs": [
    "Selective serotonin reuptake inhibitors",
    "Slow serotonin reuptake into the releasing neuron."
  ],
  "SSRI": [
    "Selective serotonin reuptake inhibitor",
    "An antidepressant that inhibits serotonin reuptake."
  ],
  "SNRIs": [
    "Serotonin and norepinephrine reuptake inhibitors",
    "Slow reuptake of both serotonin and norepinephrine."
  ],
  "SNRI": [
    "Serotonin and norepinephrine reuptake inhibitor",
    "Inhibits the transporters for both neurotransmitters."
  ],
  "MAOIs": [
    "Monoamine oxidase inhibitors",
    "Reduce enzymatic breakdown of monoamine neurotransmitters."
  ],
  "MAOI": [
    "Monoamine oxidase inhibitor",
    "Inhibits monoamine oxidase, with important food and drug interactions."
  ],
  "MAO": [
    "Monoamine oxidase",
    "Enzyme that metabolizes monoamines and tyramine."
  ],
  "TCAs": [
    "Tricyclic antidepressants",
    "Inhibit serotonin and norepinephrine reuptake and affect other receptors."
  ],
  "TCA": [
    "Tricyclic antidepressant",
    "Older antidepressant class with important anticholinergic and cardiac effects."
  ],
  "CAR-T": [
    "Chimeric antigen receptor T-cell therapy",
    "T cells are modified to recognize a chosen target on cancer cells."
  ],
  "CBC": [
    "Complete blood count",
    "Measures blood cell populations, useful for detecting marrow suppression."
  ],
  "ANC": [
    "Absolute neutrophil count",
    "Number of circulating neutrophils; low counts increase infection risk."
  ],
  "IOP": [
    "Intraocular pressure",
    "Fluid pressure inside the eye."
  ],
  "NSAIDs": [
    "Nonsteroidal anti-inflammatory drugs",
    "Reduce prostaglandin production by inhibiting cyclooxygenase enzymes."
  ],
  "NSAID": [
    "Nonsteroidal anti-inflammatory drug",
    "A drug that reduces inflammation by inhibiting cyclooxygenase."
  ],
  "PPIs": [
    "Proton pump inhibitors",
    "Block the final acid-secreting pump in stomach parietal cells."
  ],
  "PPI": [
    "Proton pump inhibitor",
    "Inhibits the gastric hydrogen-potassium ATPase pump."
  ],
  "GERD": [
    "Gastroesophageal reflux disease",
    "Reflux of stomach contents that causes troublesome symptoms or complications."
  ],
  "EPS": [
    "Extrapyramidal symptoms",
    "Drug-related movement disorders, including dystonia, akathisia and parkinsonism."
  ],
  "NMS": [
    "Neuroleptic malignant syndrome",
    "A dangerous syndrome with rigidity, fever and autonomic instability."
  ],
  "TLS": [
    "Tumor lysis syndrome",
    "Metabolic complications from rapid breakdown of cancer cells."
  ],
  "GABA-A": [
    "Gamma-aminobutyric acid type A receptor",
    "An inhibitory receptor enhanced by benzodiazepines."
  ],
  "GABA": [
    "Gamma-aminobutyric acid",
    "A major inhibitory neurotransmitter in the central nervous system."
  ],
  "5-HT3": [
    "5-hydroxytryptamine type 3 (serotonin) receptor",
    "A receptor involved in nausea and vomiting; blocked by ondansetron."
  ],
  "5-HT2A": [
    "5-hydroxytryptamine type 2A (serotonin) receptor",
    "A serotonin receptor affected by many antipsychotics."
  ],
  "5-HT1A": [
    "5-hydroxytryptamine type 1A (serotonin) receptor",
    "A receptor at which buspirone acts as a partial agonist."
  ],
  "5-FU": [
    "Fluorouracil",
    "A pyrimidine antimetabolite."
  ],
  "NK1": [
    "Neurokinin-1 receptor",
    "Substance P receptor involved in vomiting."
  ],
  "D2": [
    "Dopamine type 2 receptor",
    "Receptor affected by many antipsychotic drugs."
  ],
  "H1": [
    "Histamine type 1 receptor",
    "Involved in allergy and vestibular nausea."
  ],
  "H2": [
    "Histamine type 2 receptor",
    "Involved in stimulating stomach acid production."
  ],
  "ACh": [
    "Acetylcholine",
    "Neurotransmitter that activates cholinergic receptors."
  ],
  "HSV": [
    "Herpes simplex virus",
    "A virus that can cause corneal infection."
  ],
  "GI": [
    "Gastrointestinal",
    "Relating to the digestive tract."
  ],
  "CNS": [
    "Central nervous system",
    "Brain and spinal cord."
  ],
  "IV": [
    "Intravenous",
    "Delivered into a vein."
  ],
  "PO": [
    "Per os (by mouth)",
    "Oral administration."
  ],
  "PR": [
    "Per rectum",
    "Rectal administration."
  ],
  "PRN": [
    "Pro re nata (as needed)",
    "Medication given when indicated rather than at fixed scheduled times."
  ],
  "BP": [
    "Blood pressure",
    "Pressure exerted by blood on vessel walls."
  ],
  "ECG": [
    "Electrocardiogram",
    "Recording of cardiac electrical activity."
  ],
  "QTc": [
    "Corrected QT interval",
    "Electrocardiographic measure of ventricular electrical recovery adjusted for heart rate."
  ],
  "QT": [
    "QT interval",
    "Electrocardiographic interval representing ventricular depolarization and repolarization."
  ],
  "ER-positive": [
    "Estrogen receptor-positive",
    "Cancer cells express estrogen receptors and may respond to hormone therapy."
  ],
  "DNA": [
    "Deoxyribonucleic acid",
    "Genetic material copied before cell division."
  ],
  "RNA": [
    "Ribonucleic acid",
    "Molecule involved in gene expression and protein synthesis."
  ],
  "IL-2": [
    "Interleukin-2",
    "Immune-signaling cytokine."
  ],
  "PEG": [
    "Polyethylene glycol",
    "Osmotic laxative that retains water in the intestine."
  ],
  "CTZ": [
    "Chemoreceptor trigger zone",
    "Detects emetogenic substances and sends signals involved in vomiting."
  ],
  "MOA": [
    "Mechanism of action",
    "How a drug produces its effect."
  ],
  "NE": [
    "Norepinephrine",
    "Neurotransmitter involved in arousal, attention and autonomic responses."
  ],
  "DA": [
    "Dopamine",
    "Neurotransmitter involved in movement, motivation and other brain functions."
  ],
  "mEq/L": [
    "Milliequivalents per liter",
    "Unit used for lithium and certain electrolyte concentrations."
  ],
  "ACE": [
    "Angiotensin-converting enzyme",
    "Enzyme targeted by a class of blood pressure medications."
  ],
  "OCD": [
    "Obsessive-compulsive disorder",
    "Condition involving obsessions and/or compulsions."
  ],
  "PTSD": [
    "Post-traumatic stress disorder",
    "Condition involving persistent symptoms following trauma."
  ],
  "ATPase": [
    "Adenosine triphosphatase",
    "Enzyme that uses energy from adenosine triphosphate."
  ]
};
const PLAIN = [
  "Cancer drugs often attack fast-growing cells. Healthy fast-growing cells can be harmed too.",
  "Bone marrow makes blood cells. If chemotherapy damages it, infection, bleeding and fatigue can follow.",
  "Without usable folate, cells struggle to make the building blocks of Deoxyribonucleic acid (DNA).",
  "Purines are Deoxyribonucleic acid (DNA) and Ribonucleic acid (RNA) building blocks. These drugs interfere with their use.",
  "Pyrimidines are another group of Deoxyribonucleic acid (DNA) and Ribonucleic acid (RNA) building blocks. These drugs interrupt their production or use.",
  "A dividing cell needs a working spindle to separate chromosomes. Vincas stop it from forming properly.",
  "Taxanes freeze the spindle in place. It cannot rearrange normally during cell division.",
  "Topoisomerase II helps Deoxyribonucleic acid (DNA) unwind and rejoin. Blocking it leaves damaging breaks.",
  "Topoisomerase I normally relieves tension in Deoxyribonucleic acid (DNA). These drugs trap it on Deoxyribonucleic acid (DNA) and cause damage.",
  "Some leukemia cells rely on asparagine from the blood. Removing it deprives them of a needed nutrient.",
  "These drugs damage Deoxyribonucleic acid (DNA), preventing cancer cells from copying it normally.",
  "Anthracyclines damage Deoxyribonucleic acid (DNA) in several ways, but the heart can also be affected.",
  "These drugs damage Deoxyribonucleic acid (DNA) through different pathways. Remember bleomycin and the lungs.",
  "Selective estrogen receptor modulators (SERMs) block estrogen signals in breast tissue, slowing estrogen-sensitive cancer growth.",
  "These medicines reduce how much estrogen is made rather than blocking its receptor.",
  "Some prostate cancers grow in response to androgen signals. Hormonal therapy interferes with those signals.",
  "Targeted drugs interfere with particular molecules that help cancer cells survive or grow.",
  "Immunotherapy uses immune responses to fight cancer. Chimeric antigen receptor T-cell therapy (CAR-T) changes T cells to recognize selected targets.",
  "When many cancer cells break down quickly, their contents enter the blood and can overwhelm the kidneys.",
  "Supportive drugs help protect healthy organs or restore blood cell production during treatment.",
  "The priority is spotting treatment complications early: infection, bleeding, and IV-site injury.",
  "Medicines applied to or near the eye can reach local tissues without relying on delivery through the blood.",
  "Fluid in the eye must drain. Poor drainage can raise pressure and injure the optic nerve.",
  "A smaller pupil and improved drainage can help lower eye pressure.",
  "By slowing acetylcholine breakdown, these drugs strengthen its effects.",
  "These drugs reduce how much fluid the eye makes and may help fluid drain.",
  "Blocking beta receptors in the eye reduces fluid production.",
  "Blocking carbonic anhydrase reduces the formation of aqueous humour.",
  "These drugs draw water away from the vitreous, lowering eye pressure in selected situations.",
  "These drugs help fluid leave the eye more easily.",
  "Local anaesthetics temporarily stop nerves from transmitting pain signals.",
  "Allergy medicines reduce the effects or release of histamine and other inflammatory substances.",
  "Steroids reduce inflammation, but may increase eye pressure or infection risk.",
  "Nonsteroidal anti-inflammatory drugs (NSAIDs) reduce the production of substances that contribute to inflammation.",
  "Antibiotics target susceptible bacteria; they do not treat viral or fungal infections.",
  "Antivirals interfere with viral replication, including herpes infections of the eye.",
  "Natamycin treats fungal infections. Verteporfin is a separate light-activated treatment.",
  "Correct technique keeps the dropper clean and reduces medicine draining into the nose.",
  "Fibre-like medicines hold water in stool, increasing bulk and stimulating bowel movement.",
  "These medicines soften or lubricate stool so it is easier to pass.",
  "Osmotic laxatives keep water inside the bowel to soften stool.",
  "Stimulants increase the bowel’s movement, helping push stool along.",
  "Find the reason for constipation before choosing a drug, then monitor the response.",
  "Some medicines bind substances in the gut or protect its lining to reduce diarrhea symptoms.",
  "Blocking muscarinic signals slows bowel movement and can reduce secretions.",
  "Slowing bowel movement gives the intestine more time to absorb water.",
  "Probiotics alter intestinal microorganisms; their benefits depend on the strain and situation.",
  "Replace lost fluids and identify red flags rather than simply stopping every episode of diarrhea.",
  "H1-blocking drugs help nausea related to motion and vestibular signals, but may cause sedation.",
  "Scopolamine blocks motion-related signals traveling toward the vomiting centre.",
  "Ondansetron blocks a serotonin receptor involved in triggering vomiting.",
  "Other antiemetics target different vomiting pathways; some also help the stomach move food forward.",
  "Antacids neutralize acid that is already in the stomach. They do not stop acid production.",
  "Histamine type 2 receptor (H2) blockers reduce the histamine signal telling stomach cells to make acid.",
  "Proton pump inhibitors (PPIs) block the final acid-producing pump in stomach cells.",
  "Sucralfate forms a protective coating over damaged stomach or duodenal tissue.",
  "Psychotherapeutic drugs change chemical signaling in the brain to help manage symptoms.",
  "Older antipsychotics mainly block dopamine receptors; movement-related adverse effects are important.",
  "Newer antipsychotics affect dopamine and often serotonin signaling; adverse-effect profiles vary.",
  "Akathisia feels like an overwhelming need to move or an inability to sit still.",
  "Tardive dyskinesia can cause repeated, involuntary movements, particularly around the face and mouth.",
  "Acute dystonia is sudden, sustained muscle spasm. Involvement of breathing muscles is an emergency.",
  "Neuroleptic malignant syndrome (NMS) is a dangerous reaction often associated with dopamine-blocking drugs: fever, rigidity and unstable vital signs.",
  "Watch for abnormal movements, blood abnormalities, weight or blood sugar changes, and cardiac effects.",
  "Benzodiazepines enhance the brain’s inhibitory Gamma-aminobutyric acid (GABA) signals, making it less excitable.",
  "Buspirone acts on serotonin signaling and is used on a scheduled basis for anxiety.",
  "Lithium helps stabilize mood, but its useful blood level is close to levels that may cause toxicity.",
  "Lithium blood levels must be interpreted with symptoms and sampling time. The guide provides study ranges.",
  "Tricyclic antidepressants (TCAs) increase serotonin and norepinephrine signaling but also have important other receptor effects.",
  "Monoamine oxidase (MAO) normally breaks down monoamines. Monoamine oxidase inhibitors (MAOIs) slow that breakdown.",
  "With Monoamine oxidase (MAO) inhibited, tyramine and certain medicines can cause dangerous interactions.",
  "Excess serotonin can cause mental status changes, autonomic instability and overactive reflexes or muscles.",
  "Selective serotonin reuptake inhibitors (SSRIs) keep serotonin in the synapse longer by reducing its reuptake.",
  "Serotonin and norepinephrine reuptake inhibitors (SNRIs) reduce reuptake of both serotonin and norepinephrine.",
  "Bupropion and mirtazapine affect neurotransmitter signaling in different ways from Selective serotonin reuptake inhibitors (SSRIs).",
  "Monitor mood, adverse effects, adherence and any worsening suicidal thoughts, especially early in treatment.",
  "Age, kidney function, other medicines and individual metabolism can affect drug response."
];
const DEEP = [
  "Cancer cells often divide faster than other cells. Conventional chemotherapy interferes with copying genetic material or dividing into two cells. Hair follicles, intestinal lining and bone marrow also renew quickly, which explains why these tissues are often affected. A narrow therapeutic margin means the useful and harmful exposures can be close together.",
  "Bone marrow produces three important cell groups: neutrophils fight infection, platelets help clot blood, and red blood cells carry oxygen. When the marrow is suppressed, their counts can fall. Nadir means the lowest count after a treatment cycle; its timing depends on the drug and regimen.",
  "Folate helps cells make nucleotides, the units of genetic material. Methotrexate inhibits dihydrofolate reductase, reducing usable folate and interfering with replication. Other folate antagonists have different enzyme targets. Leucovorin supplies reduced folate in selected rescue protocols, helping normal cells recover.",
  "Adenine and guanine are purines. Cancer cells need these building blocks to copy genetic material before dividing. Purine antagonists interfere with production or use of these molecules; the resulting shortage or faulty synthesis disrupts cell growth.",
  "Cytosine, thymine and uracil are pyrimidines. These medicines mimic or interfere with normal pyrimidines, so genetic material cannot be synthesized normally. Capecitabine is converted to fluorouracil in the body; remember that the exact mechanism differs between agents.",
  "Microtubules are tiny cellular structures that form the spindle during mitosis. The spindle separates chromosomes into daughter cells. Vinca alkaloids prevent normal microtubule assembly, so the cell cannot divide properly. Vincristine can injure peripheral nerves, producing sensory or motor symptoms.",
  "Microtubules must repeatedly assemble and disassemble during cell division. Taxanes lock them into an overly stable state. Although this is the opposite action of vinca alkaloids, both interfere with chromosome separation and stop successful division.",
  "Topoisomerase II normally makes temporary cuts in both strands of genetic material to relieve twisting, then reseals them. These drugs interfere with resealing. Persistent breaks can kill dividing cells, especially during late synthesis and preparation for mitosis.",
  "Topoisomerase I normally makes a temporary cut in one strand of genetic material. When an inhibitor traps the enzyme on that strand, replication can turn the damage into more serious breaks. Irinotecan has both early cholinergic diarrhea and a distinct delayed diarrhea toxicity.",
  "Some leukemia cells cannot produce enough asparagine, an amino acid needed for protein synthesis. Asparaginase breaks down asparagine in circulation. Susceptible cells then lose a resource needed to survive. Pancreatic injury and allergic reactions are important adverse effects.",
  "Alkylating drugs attach chemical groups to genetic material; platinum drugs create similar damaging crosslinks. Crosslinks can prevent strands from separating and being copied. These drugs are not restricted to a single cell-cycle phase. Learn signature toxicities by drug rather than assuming all members are identical.",
  "Anthracyclines insert between strands of genetic material, interfere with topoisomerase II and generate damaging reactive molecules. This helps explain their anticancer action and the risk of cardiac injury. Cardiomyopathy means weakened or abnormal heart muscle function.",
  "These agents share anticancer activity but have different mechanisms. Bleomycin can produce strand breaks and is particularly associated with lung injury. Pulmonary fibrosis means scar tissue develops in the lungs, interfering with normal gas exchange.",
  "Estrogen can act like a growth signal for hormone-sensitive breast cancer. Selective estrogen receptor modulators bind estrogen receptors and change how tissues respond to estrogen. Tamoxifen blocks the signal in breast tissue but can have estrogen-like actions in other tissues, explaining the uterine risk. It does not directly stop estrogen production.",
  "Aromatase is an enzyme that converts androgens into estrogens. Aromatase inhibitors lower estrogen production, reducing the growth signal for hormone-sensitive tumors. Lower estrogen also affects bones and joints. Unlike tamoxifen, these drugs act on hormone synthesis rather than directly modulating the receptor.",
  "Androgens such as testosterone can stimulate growth of some prostate cancers. Antiandrogens such as bicalutamide interfere with androgen receptor signaling. Different hormonal agents act at different steps of this pathway; not all medicines listed in the guide are interchangeable.",
  "Targeted agents act on a specific molecular pathway rather than indiscriminately attacking every rapidly dividing cell. Imatinib inhibits selected signaling enzymes called tyrosine kinases; vorinostat changes gene regulation by inhibiting histone deacetylase. The presence of the relevant target and cancer type matters.",
  "The immune system can recognize and attack abnormal cells. In chimeric antigen receptor T-cell therapy, T cells are collected, modified to recognize a specific cancer-associated antigen, expanded and returned to the patient. Activated immune cells can release large amounts of inflammatory signals, producing cytokine release syndrome.",
  "Breaking many tumor cells releases potassium, phosphate and nucleic acids, which are metabolized into uric acid. Excess phosphate can lower calcium, and uric acid can harm the kidneys. Allopurinol limits the formation of new uric acid; rasburicase breaks down uric acid already present.",
  "Supportive agents are used to reduce specific complications, not necessarily to kill cancer. Leucovorin helps rescue folate-dependent processes in selected regimens. Dexrazoxane can reduce anthracycline cardiac injury in selected patients. Filgrastim stimulates neutrophil production.",
  "Monitoring connects a drug’s mechanism to patient safety. A falling neutrophil count raises infection risk; low platelets raise bleeding risk; mucosal injury can affect eating and swallowing. Extravasation means medication leaks from a blood vessel into nearby tissue and needs agent-specific management.",
  "The blood-eye barrier limits entry of some circulating medicines. Topical delivery places medication on the ocular surface; periocular administration places it around the eye; intraocular administration delivers it inside the eye. Local application reduces, but does not eliminate, systemic exposure.",
  "Aqueous humour is the clear fluid in the front part of the eye. It is produced by the ciliary body and drains through several pathways. In open-angle glaucoma, the drainage angle remains open but resistance is increased; in angle closure, the iris blocks access to the drainage pathway. Pressure can damage the optic nerve.",
  "Cholinergic agonists mimic acetylcholine. Pilocarpine causes the iris sphincter to contract and also contracts the ciliary muscle, helping open the trabecular drainage pathway. More fluid can leave the eye, reducing pressure. The smaller pupil and altered accommodation can affect vision.",
  "Acetylcholinesterase normally breaks down acetylcholine after signaling. Physostigmine inhibits that enzyme, so acetylcholine remains active for longer. This is indirect cholinergic stimulation, unlike pilocarpine, which directly activates receptors.",
  "Alpha-2 adrenergic receptors regulate signaling in the ciliary body. Activating them decreases aqueous humour production; some agents also increase outflow. Think of these medicines as reducing fluid input rather than relying on pupil dilation.",
  "Beta receptors help regulate aqueous humour production in the ciliary body. Blocking these receptors decreases the amount of fluid made, lowering pressure. Even eye drops can enter the bloodstream, so timolol can be relevant to patients with asthma or a slow heart rate.",
  "Carbonic anhydrase helps generate bicarbonate, which supports fluid secretion by the ciliary body. Inhibiting it reduces aqueous humour production and therefore pressure. Dorzolamide and brinzolamide are topical examples; acetazolamide also has systemic uses.",
  "Osmotic agents increase the concentration of dissolved particles outside the vitreous humour. Water shifts along the osmotic gradient, reducing vitreous volume and pressure. Unlike routine glaucoma drops, they are used in selected situations requiring pressure reduction and monitoring.",
  "Prostaglandin analogues improve drainage, especially through the uveoscleral pathway. More fluid leaves the eye without necessarily reducing how much is produced. Increased iris pigmentation and eyelash changes are characteristic effects to remember.",
  "Pain signals depend on sodium channels allowing electrical impulses to travel along nerves. Local anesthetics temporarily block those channels. The eye becomes less sensitive for a procedure, but repeated unsupervised use can harm the cornea and mask injury.",
  "Mast cells release histamine and other mediators during allergic reactions. Cromolyn reduces mediator release; olopatadine blocks histamine type 1 receptors and has mast-cell stabilizing activity. Both reduce allergy symptoms through related but distinct actions.",
  "Corticosteroids reduce the production and activity of inflammatory mediators. This helps control inflammation, but can also suppress local immune defenses. Eye pressure elevation, delayed healing and infection are important reasons for monitoring.",
  "Cyclooxygenase enzymes help produce prostaglandins that contribute to inflammation and pain. Nonsteroidal anti-inflammatory drugs inhibit these enzymes. Ophthalmic products may be used for selected postoperative or inflammatory symptoms; indications differ between products.",
  "Different antibiotic classes attack bacteria at different sites. Aminoglycosides and macrolides inhibit bacterial protein synthesis, while fluoroquinolones interfere with bacterial genetic replication. Correct classification matters because spectrum, indications and resistance patterns differ.",
  "Herpes simplex virus must copy its genetic material to reproduce. Antiviral agents interfere with that replication. Corneal infection can threaten vision, so treatment choice and monitoring require appropriate eye assessment.",
  "Natamycin acts against fungi by binding membrane sterols. Verteporfin is different: it is activated by light in photodynamic therapy to affect selected abnormal vessels. The guide places them together, but their uses and mechanisms are not equivalent.",
  "The conjunctival sac is the pocket between the lower eyelid and eyeball. Placing a drop there avoids direct impact on the cornea. Gentle pressure at the inner corner can reduce drainage through the tear duct and limit systemic absorption. Avoid touching the dropper tip to the eye or skin.",
  "Bulk-forming agents act like dietary fiber. They absorb water, making stool larger and softer. The increased bulk stretches the bowel and promotes movement. Adequate fluid is important because insufficient fluid can worsen obstruction risk.",
  "Docusate is a surfactant: it lowers surface tension, helping water mix into stool. Mineral oil coats and lubricates stool rather than working in exactly the same way. These agents aim to reduce straining, not strongly stimulate contractions.",
  "Osmosis is the movement of water toward a higher concentration of dissolved substances. Osmotic laxatives hold water in the bowel, softening stool and encouraging movement. Lactulose also traps ammonia in the colon in a form that is less readily absorbed, which is useful in hepatic encephalopathy.",
  "Stimulants increase bowel motility and secretion, helping stool move through the intestine. This differs from fiber or osmotic drugs, which primarily change stool water and bulk. Abdominal cramping and diarrhea can result from excessive effect.",
  "Constipation is a symptom with many causes, including medication effects, low fluid intake and underlying disease. Assessment helps select the correct intervention. New severe pain, vomiting or distension may indicate a condition where routine laxative use is inappropriate.",
  "Some agents bind substances on their surface, while bismuth also has mucosal and other actions. Reduced symptoms do not necessarily mean the cause has resolved. Black tongue or stool can occur with bismuth; its salicylate component is relevant to bleeding and Reye syndrome risk.",
  "Acetylcholine helps stimulate smooth muscle contraction and secretion in the digestive tract. Antimuscarinic drugs block those signals, slowing bowel movement and reducing secretions. Dry mouth, urinary retention and increased heart rate can follow from the same mechanism elsewhere in the body.",
  "Opioid receptor activation in the bowel reduces propulsive contractions. Stool stays in the intestine longer, allowing more water to be absorbed. This may improve diarrhea but can cause constipation or worsen some intestinal conditions. Loperamide mainly acts peripherally at usual doses.",
  "The intestinal microbiome is the community of microorganisms living in the gut. Some probiotic strains may help restore microbial balance after antibiotics. Effects are strain-specific; they are not a universal cure or substitute for fluid replacement.",
  "Diarrhea can cause water and electrolyte loss even when symptoms seem mild. Monitor stool frequency, hydration and signs of systemic illness. Fever, bloody stools, severe pain or distension warrant assessment rather than simply suppressing intestinal movement.",
  "Histamine type 1 and muscarinic receptors contribute to signals from the vestibular system, which detects movement and balance. Blocking these pathways can help motion sickness. The same actions can cause drowsiness, dry mouth and impaired coordination.",
  "The vestibular system sends signals to brain regions involved in vomiting. Scopolamine blocks muscarinic acetylcholine receptors in this pathway. It can reduce motion-related nausea but can also cause anticholinergic effects such as dry mouth and blurred vision.",
  "Chemotherapy and other triggers can release serotonin in the intestine, activating serotonin type 3 receptors on nerves that transmit vomiting signals. Ondansetron blocks these receptors in peripheral and central pathways. This is why it is useful for selected chemotherapy and postoperative nausea.",
  "Vomiting can be triggered through multiple receptor pathways. Metoclopramide blocks dopamine receptors and promotes upper digestive tract movement; aprepitant blocks neurokinin-1 receptors involved in substance P signaling. Different classes may be combined under appropriate protocols because they target different pathways.",
  "Antacids chemically neutralize acid already in the stomach, increasing pH. They do not inhibit the cells that make acid. Their mineral ingredients can change absorption of other medicines and cause different bowel or electrolyte effects.",
  "Histamine activates type 2 receptors on gastric parietal cells, stimulating acid secretion. Blocking this receptor reduces the signal that drives the acid pump. Famotidine is an example; the acid pump itself is not the direct target of this class.",
  "The hydrogen-potassium pump on parietal cells is the final step in secreting hydrogen ions into the stomach. Proton pump inhibitors inhibit this pump, greatly reducing acid production. Unlike antacids, they reduce new acid rather than neutralizing acid that already exists.",
  "Sucralfate acts mainly at the damaged mucosal surface. In an acidic environment it forms an adherent protective layer over an ulcer, helping shield it from acid and pepsin. This differs from medications that reduce acid production; drug spacing matters because it can bind other medications.",
  "Neurotransmitters are chemical messengers between nerve cells. Psychotherapeutic drugs change receptor activity, reuptake, breakdown or other signaling processes. Their benefits often develop through multiple downstream changes, so clinical improvement is not explained by a simple universal neurotransmitter deficiency.",
  "First-generation antipsychotics mainly reduce dopamine type 2 receptor signaling. This can improve psychotic symptoms but also disrupt dopamine pathways controlling movement. Haloperidol is especially associated with movement-related adverse effects; receptor effects also explain sedation and blood pressure changes in some agents.",
  "Many second-generation antipsychotics affect both dopamine and serotonin receptors. Their receptor profiles differ: aripiprazole has partial agonist activity at dopamine type 2 receptors. Lower movement-related risk for some agents does not mean no risk; metabolic and blood-related effects remain important.",
  "Akathisia is an internal feeling of restlessness accompanied by movement, such as pacing or shifting legs. It is a drug-related movement problem, not simply anxiety. Recognizing the difference is important because increasing an antipsychotic for apparent agitation may worsen the problem.",
  "Tardive means delayed and dyskinesia means abnormal movement. This condition may develop after prolonged exposure to dopamine receptor blocking drugs. Repeated lip smacking, chewing or tongue movements are classic clues; symptoms can persist and require clinical evaluation.",
  "Dystonia is a sustained involuntary muscle contraction. Acute dystonia can appear after starting or changing a dopamine-blocking medicine. Neck twisting, eye deviation and jaw spasms are examples. Involvement of airway muscles is a medical emergency.",
  "Dopamine disruption can produce severe rigidity, fever, altered mental status and unstable autonomic functions such as pulse and blood pressure. Muscle breakdown can increase creatine kinase and injure kidneys. Neuroleptic malignant syndrome requires urgent clinical assessment and is different from routine movement effects.",
  "Antipsychotic monitoring follows the medication’s risk profile. Movement assessments help detect extrapyramidal symptoms; glucose, weight and lipids help identify metabolic effects; blood counts are particularly important with clozapine. Cardiac electrical activity may need assessment for drugs that affect the corrected QT interval.",
  "Gamma-aminobutyric acid is an inhibitory neurotransmitter. Benzodiazepines enhance its effect at type A receptors, making neurons less excitable. This explains anxiolysis, sedation and anticonvulsant effects as well as the danger of combining them with alcohol or other central nervous system depressants.",
  "Buspirone acts as a partial agonist at serotonin type 1A receptors. A partial agonist activates a receptor but produces less maximal activity than a full agonist. Unlike a rapid-acting benzodiazepine, buspirone is generally used regularly and benefit develops over time.",
  "Lithium affects intracellular signaling involved in mood regulation, although its precise therapeutic mechanism is not fully understood. It is cleared primarily by the kidneys. Changes in kidney function, hydration or sodium balance can alter lithium levels, making regular monitoring important.",
  "A therapeutic range is the concentration associated with useful effects while limiting toxicity. The guide lists overlapping maintenance and acute mania ranges, but real targets are individualized. New coarse tremor, unsteady walking, confusion or gastrointestinal symptoms can suggest toxicity even if a level is not yet available.",
  "Tricyclic antidepressants slow the transport of serotonin and norepinephrine back into neurons. They also affect other receptors, which explains dry mouth, constipation, sedation and orthostatic hypotension. Cardiac conduction effects make overdose particularly dangerous.",
  "Monoamine oxidase normally breaks down neurotransmitters and certain other substances. Inhibiting the enzyme increases availability of monoamines. Because the enzyme also helps metabolize tyramine, certain foods and interacting medications can produce serious reactions.",
  "Tyramine is found in some aged or fermented foods. When monoamine oxidase is inhibited, excess tyramine can trigger norepinephrine release and a dangerous blood pressure rise. Combining monoamine oxidase inhibitors with serotonergic medicines can instead lead to serotonin syndrome; washout rules vary by medication.",
  "Serotonin syndrome results from excessive serotonergic activity. Three groups of findings help recognition: altered mental status, autonomic changes and neuromuscular excitation. Clonus and hyperreflexia are useful distinguishing clues compared with the severe rigidity typical of neuroleptic malignant syndrome.",
  "Serotonin normally returns to the releasing neuron through a transporter. Selective serotonin reuptake inhibitors inhibit that transporter, changing serotonin availability and downstream signaling. Clinical benefits usually take time; gastrointestinal effects, sexual effects and changes in mood should be monitored.",
  "Serotonin and norepinephrine reuptake inhibitors act on both serotonin and norepinephrine transporters. This distinguishes them from selective serotonin reuptake inhibitors. Norepinephrine signaling can also affect blood pressure and pulse, so individual risk profiles matter.",
  "Bupropion primarily affects norepinephrine and dopamine reuptake. Mirtazapine increases certain serotonin and norepinephrine signaling through receptor antagonism, with antihistamine effects that can contribute to sedation. They are not selective serotonin reuptake inhibitors and have different adverse-effect profiles.",
  "Antidepressant benefits often emerge gradually, whereas adverse effects may occur earlier. Assess mood, sleep, safety, adherence and interactions over time. Sudden discontinuation can cause withdrawal-like symptoms for some agents, so changes should follow an individualized plan.",
  "Children and older adults may respond differently because drug distribution, metabolism, kidney clearance and receptor sensitivity vary. Other medicines and individual genetics also affect exposure. Use specific patient factors, not broad assumptions about ethnicity, to understand risk."
];
const PDFS = [
  "resources/guides/PHAR1059_Antineoplastics_Study_Guide.pdf",
  "resources/guides/PHAR1059_Ophthalmic_Study_Guide_v2.pdf",
  "resources/guides/PHAR1059_GI_Study_Guide.pdf",
  "resources/guides/PHAR1059_Mental_Health_Study_Guide.pdf"
];
