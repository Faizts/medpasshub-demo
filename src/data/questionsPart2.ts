import type { Question } from '../types';

export const QUESTIONS_PART_2: Question[] = [
  {
    id: 21,
    specialty: 'Endocrinology',
    subtopic: 'Thyroid disease',
    difficulty: 'Moderate',
    title: "Graves' disease – pathophysiology",
    vignette:
      'A 29-year-old woman presents with a three-month history of weight loss, palpitations, heat intolerance and increased sweating. She has lost 6 kg despite an increased appetite.\n\nOn examination, her pulse is 112 beats/min. She has a fine tremor, a diffuse smooth goitre with an audible bruit and bilateral exophthalmos.\n\nThyroid function tests demonstrate:\n• TSH: <0.01 mU/L (0.4–4.0)\n• Free T4: 38 pmol/L (12–22)\n• Free T3: 12.5 pmol/L (3.1–6.8)',
    leadIn: 'What is the principal mechanism responsible for her thyroid dysfunction?',
    options: [
      { letter: 'A', text: 'Stimulation of the TSH receptor by circulating autoantibodies' },
      {
        letter: 'B',
        text: 'Destruction of thyroid follicles with release of stored hormones',
        rationale:
          "Destructive thyroiditis releases preformed hormone rather than increasing synthesis. It would not usually produce a thyroid bruit or characteristic Graves' ophthalmopathy.",
      },
      {
        letter: 'C',
        text: 'Excess secretion of TSH from a pituitary adenoma',
        rationale:
          'A TSH-secreting pituitary adenoma typically produces an inappropriately normal or elevated TSH despite increased circulating thyroid hormones.',
      },
      {
        letter: 'D',
        text: 'Increased iodine uptake due to autonomous thyroid nodules',
        rationale:
          "Toxic multinodular goitre produces autonomous thyroid hormone secretion, generally in a nodular rather than diffuse gland, and does not cause Graves' ophthalmopathy.",
      },
      {
        letter: 'E',
        text: "Defective thyroid hormone synthesis due to thyroid peroxidase antibodies",
        rationale:
          "Thyroid peroxidase antibodies are associated with autoimmune thyroid disease, particularly Hashimoto's thyroiditis, but are not the principal mechanism of Graves' hyperthyroidism.",
      },
    ],
    correctLetter: 'A',
    explanation:
      "Graves' disease is caused by thyroid-stimulating immunoglobulins that bind to and activate the TSH receptor on thyroid follicular cells.\n\nThis stimulates thyroid hormone synthesis and release, resulting in elevated free T4 and T3 with suppression of pituitary TSH.\n\nThe combination of diffuse goitre, thyroid bruit and Graves' ophthalmopathy is highly characteristic. Thyroid receptor antibodies (TRAb) help confirm the diagnosis.",
    reference: 'NICE NG145 – Thyroid disease: assessment and management',
    qaStatus: 'verified',
  },
  {
    id: 22,
    specialty: 'Endocrinology',
    subtopic: 'Adrenal disease',
    difficulty: 'Easy',
    title: 'Primary adrenal insufficiency',
    vignette:
      'A 36-year-old woman presents with a six-month history of increasing fatigue, reduced appetite, weight loss and intermittent dizziness when standing.\n\nExamination demonstrates generalised skin hyperpigmentation, particularly over the palmar creases and buccal mucosa. Her blood pressure is 92/58 mmHg.\n\nInvestigations:\n• Sodium: 126 mmol/L (135–145)\n• Potassium: 5.7 mmol/L (3.5–5.0)\n• 9 am cortisol: 65 nmol/L\n• Plasma ACTH: markedly elevated',
    leadIn: 'What is the most likely diagnosis?',
    options: [
      {
        letter: 'A',
        text: 'Secondary adrenal insufficiency',
        rationale:
          'Secondary adrenal insufficiency is caused by inadequate pituitary ACTH production. ACTH is usually low or inappropriately normal, hyperpigmentation is absent and hyperkalaemia is uncommon because aldosterone is generally preserved.',
      },
      {
        letter: 'B',
        text: 'Syndrome of inappropriate ADH secretion',
        rationale:
          'SIADH may cause hyponatraemia but does not explain elevated ACTH, hyperpigmentation or typical mineralocorticoid deficiency.',
      },
      { letter: 'C', text: 'Primary adrenal insufficiency' },
      {
        letter: 'D',
        text: 'Primary hyperaldosteronism',
        rationale:
          'Primary hyperaldosteronism causes sodium retention, hypertension and often hypokalaemia rather than hypotension and hyperkalaemia.',
      },
      {
        letter: 'E',
        text: 'Central hypothyroidism',
        rationale:
          'Central hypothyroidism may cause fatigue and hyponatraemia but would not explain the elevated ACTH, pigmentation or typical electrolyte pattern.',
      },
    ],
    correctLetter: 'C',
    explanation:
      "Primary adrenal insufficiency (Addison's disease) results from failure of the adrenal cortex to produce sufficient cortisol and often aldosterone.\n\nLow cortisol removes negative feedback on the hypothalamus and pituitary, causing elevated ACTH. Increased ACTH and related melanocortin activity produce hyperpigmentation.\n\nAldosterone deficiency causes renal sodium loss, hypovolaemia and hyperkalaemia. The combination of hypotension, hyponatraemia, hyperkalaemia, hyperpigmentation and elevated ACTH strongly indicates primary adrenal insufficiency. Further assessment includes appropriate dynamic testing where needed and investigation of the underlying cause.",
    reference: 'NICE NG243 – Adrenal insufficiency: identification and management (2024)',
    qaStatus: 'verified',
  },
  {
    id: 23,
    specialty: 'Endocrinology',
    subtopic: 'Adrenal disease and hypertension',
    difficulty: 'Moderate',
    title: 'Hypertension with hypokalaemia',
    vignette:
      "A 43-year-old man is referred for investigation of poorly controlled hypertension despite treatment with two antihypertensive agents.\n\nHis blood pressure is 176/104 mmHg. He reports occasional muscle weakness and nocturia. There are no features of Cushing's syndrome.\n\nBiochemical investigations demonstrate:\n• Sodium: 145 mmol/L\n• Potassium: 2.9 mmol/L\n• Bicarbonate: 32 mmol/L\n• Plasma renin: markedly suppressed\n• Plasma aldosterone: elevated",
    leadIn: 'What is the most likely diagnosis?',
    options: [
      {
        letter: 'A',
        text: 'Renal artery stenosis',
        rationale:
          'Renal artery stenosis produces secondary hyperaldosteronism through activation of the renin–angiotensin–aldosterone system. Renin would generally be elevated.',
      },
      {
        letter: 'B',
        text: 'Liddle syndrome',
        rationale:
          'Liddle syndrome causes increased renal epithelial sodium-channel activity and typically suppresses both renin and aldosterone.',
      },
      { letter: 'C', text: 'Primary aldosteronism' },
      {
        letter: 'D',
        text: 'Primary adrenal insufficiency',
        rationale:
          'Primary adrenal insufficiency usually causes hypotension and may cause hyperkalaemia because of aldosterone deficiency.',
      },
      {
        letter: 'E',
        text: 'Apparent mineralocorticoid excess caused by liquorice ingestion',
        rationale:
          'Liquorice-associated apparent mineralocorticoid excess results from inhibition of 11β-hydroxysteroid dehydrogenase type 2, allowing cortisol to stimulate mineralocorticoid receptors. Both renin and aldosterone are typically suppressed.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'Primary aldosteronism is characterised by autonomous aldosterone production, leading to excessive sodium retention, hypertension, renal potassium loss and metabolic alkalosis.\n\nRenin is suppressed through negative feedback from increased effective circulating volume. The combination of elevated aldosterone and suppressed renin is the key biochemical feature.\n\nThe aldosterone-to-renin ratio is used for screening. The 2025 Endocrine Society guideline recommends broader screening for primary aldosteronism in people with hypertension, with subsequent investigation guided by biochemical findings and treatment preferences.',
    reference: 'Endocrine Society – Primary Aldosteronism Clinical Practice Guideline (2025)',
    qaStatus: 'verified',
  },
  {
    id: 24,
    specialty: 'Endocrinology',
    subtopic: 'Calcium and parathyroid disorders',
    difficulty: 'Difficult',
    title: 'Hypercalcaemia with inappropriately normal PTH',
    vignette:
      'A 32-year-old woman is referred after hypercalcaemia is identified during routine blood tests. She is asymptomatic and has no history of renal stones or fractures.\n\nHer mother and maternal grandfather have also been told that their calcium levels are mildly elevated.\n\nInvestigations:\n• Adjusted calcium: 2.78 mmol/L (2.20–2.60)\n• Phosphate: 0.85 mmol/L (0.8–1.5)\n• PTH: 5.9 pmol/L (1.6–6.9)\n• eGFR: 95 mL/min/1.73 m²\n• Vitamin D: normal\n• Calcium-to-creatinine clearance ratio: 0.006\n\nShe takes no regular medication.',
    leadIn: 'What is the most likely diagnosis?',
    options: [
      {
        letter: 'A',
        text: 'Primary hyperparathyroidism',
        rationale:
          'Primary hyperparathyroidism also causes hypercalcaemia with elevated or inappropriately normal PTH, but urinary calcium excretion is generally higher. A very low clearance ratio and family history favour FHH.',
      },
      {
        letter: 'B',
        text: 'Malignancy-associated hypercalcaemia',
        rationale: 'Hypercalcaemia of malignancy usually suppresses PTH and often develops more rapidly.',
      },
      { letter: 'C', text: 'Familial hypocalciuric hypercalcaemia' },
      {
        letter: 'D',
        text: 'Vitamin D intoxication',
        rationale:
          'Vitamin D intoxication causes PTH-independent hypercalcaemia with suppressed PTH and generally increased urinary calcium excretion.',
      },
      {
        letter: 'E',
        text: 'Tertiary hyperparathyroidism',
        rationale:
          'Tertiary hyperparathyroidism usually develops after longstanding secondary hyperparathyroidism, particularly in advanced chronic kidney disease. Renal function is normal in this patient.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'Familial hypocalciuric hypercalcaemia (FHH) is an inherited disorder most commonly caused by an inactivating mutation affecting the calcium-sensing receptor pathway.\n\nThis alters calcium sensing, resulting in lifelong mild hypercalcaemia, normal or mildly elevated PTH and reduced urinary calcium excretion.\n\nA calcium-to-creatinine clearance ratio below 0.01 strongly favours FHH, although there is overlap with primary hyperparathyroidism. The family history provides further support. Genetic testing can help establish the diagnosis when appropriate.\n\nFHH is generally benign and parathyroidectomy is usually ineffective.',
    reference: 'Fifth International Workshop – Primary hyperparathyroidism: diagnosis and evaluation (2022)',
    qaStatus: 'verified',
  },
  {
    id: 25,
    specialty: 'Endocrinology',
    subtopic: 'Diabetes and metabolic emergencies',
    difficulty: 'Moderate',
    title: 'Potassium homeostasis in diabetic ketoacidosis',
    vignette:
      'A 24-year-old man with type 1 diabetes is admitted with vomiting, abdominal pain and increasing lethargy. He has omitted several insulin doses during an intercurrent illness.\n\nInvestigations demonstrate:\n• Glucose: 29 mmol/L\n• Blood ketones: 6.5 mmol/L\n• Venous pH: 7.12\n• Bicarbonate: 9 mmol/L\n• Potassium: 5.6 mmol/L\n\nThe clinical team diagnoses diabetic ketoacidosis (DKA).',
    leadIn: 'Which statement best explains the elevated serum potassium concentration?',
    options: [
      {
        letter: 'A',
        text: 'Total body potassium stores are increased because of excessive dietary absorption',
        rationale: 'DKA generally produces depletion rather than accumulation of total body potassium.',
      },
      {
        letter: 'B',
        text: 'Aldosterone secretion is completely suppressed during DKA',
        rationale:
          'Aldosterone is not uniformly suppressed. Volume depletion may stimulate the renin–angiotensin–aldosterone system and promote potassium loss.',
      },
      {
        letter: 'C',
        text: 'Potassium moves into cells because of insulin deficiency',
        rationale:
          'Insulin normally stimulates potassium entry into cells. Insulin deficiency therefore reduces cellular potassium uptake.',
      },
      {
        letter: 'D',
        text: 'Insulin deficiency and hypertonicity promote potassium movement into the extracellular fluid despite total body potassium depletion',
      },
      {
        letter: 'E',
        text: 'Increased renal potassium retention is the sole mechanism',
        rationale:
          'Renal handling may contribute to the measured potassium level, especially if renal function is impaired, but does not solely explain the characteristic paradox of elevated serum potassium with reduced total body stores.',
      },
    ],
    correctLetter: 'D',
    explanation:
      'Patients with DKA commonly have substantial total body potassium depletion because of osmotic diuresis, urinary losses and sometimes vomiting.\n\nDespite this, serum potassium may initially be normal or elevated. Insulin deficiency reduces cellular potassium uptake, while hypertonicity and metabolic disturbances contribute to potassium movement from the intracellular to extracellular compartment.\n\nWhen insulin treatment begins, potassium shifts back into cells and the serum concentration may fall rapidly. This is why frequent potassium monitoring and appropriate replacement are essential.',
    reference: 'Joint British Diabetes Societies – Management of Diabetic Ketoacidosis in Adults (2023)',
    qaStatus: 'verified',
  },
  {
    id: 26,
    specialty: 'Endocrinology',
    subtopic: 'Pituitary disease',
    difficulty: 'Difficult',
    title: 'Pituitary macroadenoma and hormone replacement',
    vignette:
      'A 56-year-old woman is investigated for progressive fatigue, weight gain and reduced energy. She has recently developed headaches and difficulty seeing objects in her peripheral visual fields.\n\nMRI of the pituitary demonstrates a 2.5 cm macroadenoma compressing the optic chiasm.\n\nHormonal investigations reveal:\n• Free T4: 7 pmol/L (12–22)\n• TSH: 1.1 mU/L (0.4–4.0)\n• 9 am cortisol: 55 nmol/L\n• ACTH: low\n\nShe is haemodynamically stable and requires endocrine hormone replacement while urgent specialist assessment is arranged.',
    leadIn: 'Which treatment should be initiated first?',
    options: [
      {
        letter: 'A',
        text: 'Levothyroxine',
        rationale:
          'Levothyroxine is indicated for central hypothyroidism but should be started only after adrenal insufficiency has been addressed.',
      },
      {
        letter: 'B',
        text: 'Fludrocortisone',
        rationale:
          'Fludrocortisone replaces mineralocorticoid activity and is generally not required in secondary adrenal insufficiency because the renin–angiotensin system preserves aldosterone production.',
      },
      { letter: 'C', text: 'Hydrocortisone' },
      {
        letter: 'D',
        text: 'Desmopressin',
        rationale:
          'Desmopressin is used for arginine vasopressin deficiency (central diabetes insipidus), which is not demonstrated in this case.',
      },
      {
        letter: 'E',
        text: 'Cabergoline',
        rationale:
          'Cabergoline is appropriate for a prolactinoma, but no evidence of prolactin excess is provided. In any event, cortisol deficiency must be addressed.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'This patient has hypopituitarism resulting in central hypothyroidism and central adrenal insufficiency.\n\nLow free T4 with an inappropriately normal TSH indicates central hypothyroidism. The very low morning cortisol together with low ACTH supports ACTH deficiency.\n\nGlucocorticoid replacement must be initiated before thyroid hormone replacement in patients with known or suspected central adrenal insufficiency. Starting levothyroxine first increases cortisol clearance and metabolic requirements, potentially precipitating an adrenal crisis.\n\nHydrocortisone is therefore the priority. The compressive visual symptoms also require urgent specialist pituitary assessment.',
    reference: 'Endocrine Society – Hormone Replacement in Hypopituitarism (2016)',
    qaStatus: 'verified',
  },
  {
    id: 27,
    specialty: 'Endocrinology',
    subtopic: 'Cortisol excess',
    difficulty: 'Moderate',
    title: "Initial investigation of suspected Cushing's syndrome",
    vignette:
      "A 45-year-old woman presents with progressive weight gain, muscle weakness and easy bruising over the past year.\n\nExamination reveals central obesity, facial plethora, wide violaceous abdominal striae and proximal muscle weakness.\n\nHer blood pressure is 158/96 mmHg and HbA1c is 60 mmol/mol. She does not take oral, inhaled, topical or injected corticosteroids.\n\nThe clinical team suspects endogenous Cushing's syndrome.",
    leadIn: 'Which is the most appropriate initial screening investigation?',
    options: [
      {
        letter: 'A',
        text: 'Random serum cortisol',
        rationale:
          "Random cortisol varies substantially through the day and is not a reliable screening test for Cushing's syndrome.",
      },
      { letter: 'B', text: '1 mg overnight dexamethasone suppression test' },
      {
        letter: 'C',
        text: 'Plasma ACTH concentration alone',
        rationale:
          'ACTH measurement is primarily used to establish whether confirmed endogenous hypercortisolism is ACTH-dependent or ACTH-independent.',
      },
      {
        letter: 'D',
        text: 'MRI of the pituitary gland',
        rationale:
          'Pituitary MRI should not precede biochemical confirmation because incidental pituitary abnormalities can be misleading.',
      },
      {
        letter: 'E',
        text: '24-hour urinary catecholamines',
        rationale:
          'Urinary catecholamine testing is used for suspected catecholamine-producing tumours rather than cortisol excess.',
      },
    ],
    correctLetter: 'B',
    explanation:
      "The overnight 1 mg dexamethasone suppression test is an accepted initial screening test for endogenous Cushing's syndrome.\n\nDexamethasone is administered at approximately 11 pm and serum cortisol is measured the following morning. In individuals without autonomous cortisol excess, dexamethasone suppresses ACTH release and therefore reduces cortisol secretion.\n\nFailure to suppress cortisol appropriately raises suspicion of Cushing's syndrome. Other recommended initial tests include late-night salivary cortisol and 24-hour urinary free cortisol, depending on clinical evaluation and confirmation. Abnormal results generally require further endocrine evaluation and confirmation.",
    reference: "Endocrine Society – Diagnosis of Cushing's Syndrome Clinical Practice Guideline",
    qaStatus: 'verified',
  },
  {
    id: 28,
    specialty: 'Endocrinology',
    subtopic: 'Pituitary hormone excess',
    difficulty: 'Moderate',
    title: 'Biochemical confirmation of acromegaly',
    vignette:
      'A 51-year-old man is referred after reporting progressive enlargement of his hands and feet. He has required larger shoes over the past five years and has noticed that his wedding ring no longer fits.\n\nExamination reveals coarse facial features, frontal bossing, macroglossia and enlarged hands.\n\nHe has recently been diagnosed with obstructive sleep apnoea and hypertension.\n\nSerum IGF-1 is mildly elevated on two occasions, but the endocrinologist considers the result borderline after accounting for age and assay-specific reference ranges.',
    leadIn: 'Which investigation is most appropriate to help confirm the diagnosis?',
    options: [
      {
        letter: 'A',
        text: 'Repeat a single random growth hormone measurement',
        rationale:
          'Growth hormone secretion is pulsatile, making a single random measurement unreliable for diagnosis.',
      },
      { letter: 'B', text: 'Oral glucose tolerance test with serial growth hormone measurements' },
      {
        letter: 'C',
        text: 'Water deprivation test',
        rationale:
          'Water deprivation testing investigates polyuria–polydipsia syndromes such as arginine vasopressin deficiency.',
      },
      {
        letter: 'D',
        text: 'Short Synacthen test',
        rationale: 'The short Synacthen test assesses adrenal cortisol response to synthetic ACTH.',
      },
      {
        letter: 'E',
        text: 'High-dose dexamethasone suppression test',
        rationale:
          'High-dose dexamethasone suppression testing has historically been used in the investigation of ACTH-dependent hypercortisolism and does not assess acromegaly.',
      },
    ],
    correctLetter: 'B',
    explanation:
      'Serum IGF-1 is the preferred initial biochemical test for suspected acromegaly because it reflects integrated growth hormone activity and is more stable than random GH concentrations.\n\nWhen IGF-1 results are equivocal, an oral glucose tolerance test (OGTT) with serial GH measurements can help confirm the diagnosis.\n\nIn healthy individuals, hyperglycaemia suppresses GH secretion. In acromegaly, GH fails to suppress appropriately. The exact diagnostic threshold depends on the assay and clinical context.',
    reference: 'Endocrine Society – Acromegaly Clinical Practice Guideline',
    qaStatus: 'verified',
  },
  {
    id: 29,
    specialty: 'Endocrinology',
    subtopic: 'Water balance and pituitary physiology',
    difficulty: 'Difficult',
    title: 'Polyuria following pituitary surgery',
    vignette:
      'A 39-year-old woman develops profound thirst and polyuria two days after transsphenoidal surgery for a pituitary macroadenoma.\n\nHer urine output increases to 7 litres over 24 hours. She is alert but complains of a persistent dry mouth.\n\nInvestigations demonstrate:\n• Serum sodium: 151 mmol/L\n• Plasma osmolality: 315 mOsm/kg\n• Urine osmolality: 95 mOsm/kg\n• Blood glucose: 5.8 mmol/L\n\nUnder specialist supervision, desmopressin is administered and urine osmolality increases to 650 mOsm/kg.',
    leadIn: 'What is the most likely diagnosis?',
    options: [
      {
        letter: 'A',
        text: 'Nephrogenic diabetes insipidus (AVP resistance)',
        rationale:
          'Nephrogenic diabetes insipidus results from renal resistance to vasopressin. Urine osmolality would show little or no increase following desmopressin in complete nephrogenic disease.',
      },
      {
        letter: 'B',
        text: 'Primary polydipsia',
        rationale:
          'Primary polydipsia generally results in low or low-normal plasma sodium because excessive water intake dilutes serum sodium.',
      },
      {
        letter: 'C',
        text: 'Syndrome of inappropriate ADH secretion',
        rationale:
          'SIADH causes water retention, hyponatraemia and inappropriately concentrated urine rather than hypernatraemia and large volumes of dilute urine.',
      },
      {
        letter: 'D',
        text: 'Osmotic diuresis caused by hyperglycaemia',
        rationale:
          'Hyperglycaemic osmotic diuresis occurs when excess filtered glucose produces urinary solute losses. The glucose concentration is normal in this case.',
      },
      { letter: 'E', text: 'Central diabetes insipidus (AVP deficiency)' },
    ],
    correctLetter: 'E',
    explanation:
      'Central diabetes insipidus, now also termed arginine vasopressin deficiency (AVP-D), results from inadequate secretion of vasopressin from the hypothalamic–posterior pituitary system.\n\nIt can develop after pituitary surgery. The typical findings are polyuria, very dilute urine, elevated plasma osmolality and potentially hypernatraemia.\n\nA marked rise in urine osmolality following desmopressin indicates that the kidneys retain their ability to respond to vasopressin. This strongly supports central rather than nephrogenic diabetes insipidus.\n\nDesmopressin is the usual replacement treatment, with careful monitoring of fluid balance and sodium concentrations.',
    reference: 'Endotext – Diagnostic Tests for Diabetes Insipidus; Society for Endocrinology Guidance',
    qaStatus: 'verified',
  },
  {
    id: 30,
    specialty: 'Endocrinology',
    subtopic: 'Multiple endocrine neoplasia',
    difficulty: 'Moderate',
    title: 'MEN type 2 and preoperative assessment',
    vignette:
      'A 34-year-old woman is found to carry a pathogenic RET proto-oncogene variant associated with multiple endocrine neoplasia type 2A (MEN2A). Her father underwent surgery for medullary thyroid carcinoma.\n\nHer serum calcitonin is elevated and she is being assessed for total thyroidectomy.\n\nShe denies headaches, palpitations or episodic sweating. Her blood pressure is 126/78 mmHg.',
    leadIn: 'Which investigation is most important before proceeding with thyroid surgery?',
    options: [
      {
        letter: 'A',
        text: 'Serum thyroid peroxidase antibodies',
        rationale:
          'Thyroid peroxidase antibodies are used in assessing autoimmune thyroid disease and do not screen for phaeochromocytoma.',
      },
      { letter: 'B', text: 'Plasma free metanephrines' },
      {
        letter: 'C',
        text: 'Overnight dexamethasone suppression test',
        rationale:
          "The dexamethasone suppression test screens for Cushing's syndrome rather than catecholamine excess.",
      },
      {
        letter: 'D',
        text: 'Short Synacthen test',
        rationale: 'The Synacthen test assesses adrenal cortisol reserve and cannot exclude a catecholamine-secreting tumour.',
      },
      {
        letter: 'E',
        text: '24-hour urinary 5-hydroxyindoleacetic acid',
        rationale:
          'Urinary 5-HIAA is used mainly to investigate serotonin-secreting neuroendocrine tumours associated with carcinoid syndrome.',
      },
    ],
    correctLetter: 'B',
    explanation:
      'MEN2A is associated with medullary thyroid carcinoma, phaeochromocytoma and, in some patients, primary hyperparathyroidism.\n\nBefore thyroidectomy, patients with MEN2 must be screened for phaeochromocytoma using plasma free metanephrines or urinary fractionated metanephrines.\n\nAn undiagnosed catecholamine-secreting tumour can cause life-threatening hypertensive crises during anaesthesia or surgery, even if the patient has no typical symptoms.\n\nIf a functioning phaeochromocytoma is identified, it should generally be managed before thyroid surgery, including appropriate alpha-blockade and adrenal surgery where indicated.',
    reference: 'National Cancer Institute – Multiple Endocrine Neoplasia Type 2; ATA medullary thyroid cancer guidance',
    qaStatus: 'verified',
  },
  {
    id: 31,
    specialty: 'Gastroenterology and hepatology',
    subtopic: 'Small bowel and malabsorption',
    difficulty: 'Easy',
    title: 'Coeliac disease – initial investigation',
    vignette:
      'A 31-year-old woman presents with a nine-month history of intermittent diarrhoea, abdominal bloating and fatigue. She has unintentionally lost 4 kg.\n\nHer past medical history includes autoimmune thyroid disease. Examination reveals mild pallor but is otherwise unremarkable.\n\nInvestigations:\n• Haemoglobin: 102 g/L (115–160)\n• MCV: 72 fL (80–100)\n• Ferritin: 8 µg/L (15–150)\n• CRP: 3 mg/L (0–5)\n\nShe is still consuming gluten regularly. Coeliac disease is suspected.',
    leadIn: 'Which is the most appropriate initial investigation?',
    options: [
      {
        letter: 'A',
        text: 'Serum anti-gliadin IgG antibodies alone',
        rationale:
          'Older anti-gliadin antibody assays have inferior diagnostic performance and are not recommended as the preferred initial test.',
      },
      { letter: 'B', text: 'Serum IgA tissue transglutaminase antibodies and total IgA' },
      {
        letter: 'C',
        text: 'HLA-DQ2 and HLA-DQ8 genotyping',
        rationale:
          'HLA-DQ2/DQ8 testing has a high negative predictive value but poor positive predictive value because these alleles are common in the general population. It is not the usual first-line investigation.',
      },
      {
        letter: 'D',
        text: 'Colonoscopy with terminal ileal biopsies',
        rationale:
          'Colonoscopy does not directly assess the proximal small-bowel mucosal changes of coeliac disease.',
      },
      {
        letter: 'E',
        text: 'Faecal calprotectin',
        rationale:
          'Faecal calprotectin helps investigate intestinal inflammation, particularly inflammatory bowel disease, but is not a diagnostic test for coeliac disease.',
      },
    ],
    correctLetter: 'B',
    explanation:
      'Serum IgA anti-tissue transglutaminase (tTG) antibodies are the recommended first-line serological investigation for suspected coeliac disease, alongside measurement of total serum IgA.\n\nTotal IgA is important because selective IgA deficiency is more common in people with coeliac disease and may produce false-negative IgA-based serology. Patients should remain on a gluten-containing diet during testing. IgG-based testing is used if IgA deficiency is present.\n\nThe 2026 BSG guidance allows a no-biopsy diagnostic pathway for selected adults with strongly positive serology, but biopsy remains important in other circumstances.',
    learningPoint: 'Coeliac screening: IgA anti-tTG + total IgA, while the patient is eating gluten.',
    reference: 'BSG – Adult coeliac disease guideline (2026)',
    qaStatus: 'verified',
  },
  {
    id: 32,
    specialty: 'Gastroenterology and hepatology',
    subtopic: "Crohn's disease and malabsorption",
    difficulty: 'Moderate',
    title: 'Persistent diarrhoea following ileal resection',
    vignette:
      "A 38-year-old man with Crohn's disease undergoes ileocaecal resection involving 30 cm of terminal ileum for a fibrotic stricture.\n\nSix months later, he reports opening his bowels six times daily with watery stools, urgency and occasional nocturnal diarrhoea. His weight is stable and he has no abdominal pain, fever or rectal bleeding.\n\nInvestigations demonstrate:\n• CRP: 2 mg/L\n• Faecal calprotectin: 35 µg/g\n• Stool microbiology: negative\n• Recent ileocolonoscopy: no evidence of active inflammation",
    leadIn: 'What is the most likely cause of his ongoing diarrhoea?',
    options: [
      {
        letter: 'A',
        text: "Active recurrent ileal Crohn's disease",
        rationale:
          'Normal inflammatory markers, low calprotectin and a recent normal ileocolonoscopy make active recurrence less likely, although they do not exclude all small-bowel disease.',
      },
      {
        letter: 'B',
        text: 'Pancreatic exocrine insufficiency',
        rationale:
          'Pancreatic exocrine insufficiency generally produces fat malabsorption with bulky, greasy stools and may lead to weight loss.',
      },
      {
        letter: 'C',
        text: 'Microscopic colitis',
        rationale:
          'Microscopic colitis causes watery diarrhoea but is less directly suggested by this specific postoperative history.',
      },
      { letter: 'D', text: 'Bile acid malabsorption' },
      {
        letter: 'E',
        text: 'Coeliac disease',
        rationale:
          'Coeliac disease is a possible cause of chronic diarrhoea but does not explain the strong temporal relationship with terminal ileal resection as well as bile acid malabsorption.',
      },
    ],
    correctLetter: 'D',
    explanation:
      "The terminal ileum is the principal site of active bile acid reabsorption. Ileal inflammation or resection reduces bile acid absorption, allowing excess bile acids to enter the colon, where they stimulate water and electrolyte secretion and increase colonic motility.\n\nThis causes bile acid diarrhoea, which is common following ileal resection for Crohn's disease. Normal inflammatory markers, low faecal calprotectin and reassuring endoscopic findings support a non-inflammatory cause.\n\nBile acid sequestrants such as colestyramine or colesevelam may provide symptomatic relief. The BSG recommends considering this diagnosis when diarrhoea persists without evidence of active Crohn's disease.",
    learningPoint: 'Terminal ileal resection can cause bile acid diarrhoea and vitamin B12 deficiency.',
    reference: 'BSG – IBD and postoperative bile acid diarrhoea',
    qaStatus: 'verified',
  },
  {
    id: 33,
    specialty: 'Gastroenterology and hepatology',
    subtopic: 'Hepatobiliary disease',
    difficulty: 'Difficult',
    title: 'Ulcerative colitis and abnormal liver function',
    vignette:
      'A 42-year-old man with a 12-year history of ulcerative colitis is found to have persistently abnormal liver function tests at routine follow-up.\n\nHe reports mild fatigue and occasional generalised itching. He has no history of heavy alcohol consumption or gallstones.\n\nInvestigations:\n• Bilirubin: 18 µmol/L (0–21)\n• ALP: 425 U/L (30–130)\n• ALT: 64 U/L (0–45)\n• GGT: 290 U/L (0–55)\n• Antimitochondrial antibodies: negative\n\nMagnetic resonance cholangiopancreatography demonstrates multiple short strictures with intervening dilated segments of intrahepatic and extrahepatic bile ducts.',
    leadIn: 'What is the most likely diagnosis?',
    options: [
      {
        letter: 'A',
        text: 'Primary biliary cholangitis',
        rationale:
          'Primary biliary cholangitis usually affects small intrahepatic bile ducts and is commonly associated with positive antimitochondrial antibodies. Large-duct beading is not characteristic.',
      },
      {
        letter: 'B',
        text: 'IgG4-related sclerosing cholangitis',
        rationale:
          'IgG4-related sclerosing cholangitis can mimic PSC but more commonly involves longer strictures and may be associated with autoimmune pancreatitis and raised serum IgG4.',
      },
      { letter: 'C', text: 'Primary sclerosing cholangitis' },
      {
        letter: 'D',
        text: 'Choledocholithiasis',
        rationale:
          'Choledocholithiasis generally causes focal biliary obstruction from a stone rather than diffuse multifocal strictures.',
      },
      {
        letter: 'E',
        text: 'Autoimmune hepatitis',
        rationale:
          'Autoimmune hepatitis typically produces predominantly hepatocellular liver enzyme abnormalities, often with raised IgG and disease-associated autoantibodies.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'Primary sclerosing cholangitis (PSC) is a chronic cholestatic liver disease characterised by inflammation and fibrosis of the intrahepatic and/or extrahepatic bile ducts, causing multifocal stricturing.\n\nMRCP typically demonstrates alternating areas of narrowing and dilatation, producing a beaded appearance.\n\nPSC has a strong association with inflammatory bowel disease, particularly ulcerative colitis. Important complications include cholangiocarcinoma, gallbladder malignancy and increased colorectal cancer risk in patients with associated colitis.',
    learningPoint: 'PSC is associated with ulcerative colitis, a cholestatic LFT pattern and beading of the bile ducts.',
    reference: 'BSG – Inflammatory bowel disease in adults (2025)',
    qaStatus: 'verified',
  },
  {
    id: 34,
    specialty: 'Gastroenterology and hepatology',
    subtopic: 'Cirrhosis and ascites',
    difficulty: 'Moderate',
    title: 'Spontaneous bacterial peritonitis',
    vignette:
      'A 58-year-old man with alcohol-related cirrhosis is admitted with increasing abdominal discomfort, fever and worsening confusion.\n\nHis temperature is 38.4°C, blood pressure 112/68 mmHg and heart rate 108 beats/min. Examination reveals jaundice, ascites and mild diffuse abdominal tenderness without guarding.\n\nDiagnostic paracentesis demonstrates:\n• Ascitic fluid white cell count: 600 cells/mm³\n• Neutrophils: 70%\n• Ascitic fluid protein: 8 g/L\n• Gram stain: no organisms identified\n\nThere is no evidence of bowel perforation or a surgically treatable intra-abdominal source.',
    leadIn: 'What is the most appropriate next step?',
    options: [
      {
        letter: 'A',
        text: 'Await ascitic fluid culture results before commencing antibiotics',
        rationale:
          'Treatment should not be delayed while waiting for cultures because SBP can progress rapidly to sepsis and renal dysfunction.',
      },
      {
        letter: 'B',
        text: 'Start oral metronidazole alone',
        rationale:
          'Metronidazole alone does not provide appropriate empirical coverage for the usual causative organisms.',
      },
      {
        letter: 'C',
        text: 'Perform emergency laparotomy',
        rationale:
          'Emergency surgery is not routinely indicated for SBP in the absence of a secondary intra-abdominal source.',
      },
      {
        letter: 'D',
        text: 'Increase spironolactone and furosemide doses',
        rationale:
          'Increasing diuretics may worsen intravascular depletion and renal impairment during infection.',
      },
      { letter: 'E', text: 'Commence empirical intravenous antibiotics for spontaneous bacterial peritonitis' },
    ],
    correctLetter: 'E',
    explanation:
      'The absolute ascitic neutrophil count is 600 × 0.70 = 420 cells/mm³, exceeding the diagnostic threshold of 250 cells/mm³ for spontaneous bacterial peritonitis (SBP).\n\nSBP should be treated promptly with empirical antibiotics selected according to local guidance and resistance patterns. A third-generation cephalosporin is a common choice for community-acquired infection where appropriate.\n\nNegative microscopy or culture does not exclude SBP. Intravenous albumin should also be considered according to the patient’s renal function, bilirubin and clinical risk.',
    learningPoint: 'SBP is diagnosed when ascitic fluid PMN count is at least 250 cells/mm³, regardless of culture positivity.',
    reference: 'AASLD – Ascites and spontaneous bacterial peritonitis',
    qaStatus: 'verified',
  },
  {
    id: 35,
    specialty: 'Gastroenterology and hepatology',
    subtopic: 'Metabolic liver disease',
    difficulty: 'Easy',
    title: 'Hereditary haemochromatosis',
    vignette:
      'A 49-year-old man is referred after routine blood tests demonstrate abnormal liver enzymes. He complains of fatigue, reduced libido and pain in the second and third metacarpophalangeal joints of both hands.\n\nHis father was diagnosed with cirrhosis in his early sixties.\n\nInvestigations:\n• ALT: 85 U/L\n• AST: 72 U/L\n• Ferritin: 920 µg/L\n• Transferrin saturation: 78%\n• Hepatitis B and C serology: negative',
    leadIn: 'Which genetic abnormality is most strongly associated with the likely diagnosis?',
    options: [
      { letter: 'A', text: 'HFE C282Y homozygosity' },
      {
        letter: 'B',
        text: 'ATP7B mutation',
        rationale: "ATP7B mutations cause Wilson's disease, which leads to copper rather than iron accumulation.",
      },
      {
        letter: 'C',
        text: 'SERPINA1 mutation',
        rationale:
          'SERPINA1 mutations cause alpha-1 antitrypsin deficiency, associated with liver disease and pulmonary emphysema.',
      },
      {
        letter: 'D',
        text: 'HFE H63D heterozygosity alone',
        rationale:
          'A single HFE H63D variant rarely causes clinically significant hereditary iron overload without other contributing factors.',
      },
      {
        letter: 'E',
        text: 'CFTR mutation',
        rationale: 'CFTR mutations cause cystic fibrosis and are not the typical genetic cause of iron overload.',
      },
    ],
    correctLetter: 'A',
    explanation:
      'Hereditary haemochromatosis is commonly associated with homozygosity for the HFE C282Y variant, causing dysregulated iron absorption and progressive tissue iron deposition.\n\nClassical features include elevated transferrin saturation, raised ferritin, chronic liver disease, diabetes, hypogonadism and arthropathy affecting the second and third metacarpophalangeal joints.\n\nA transferrin saturation of 78% provides strong evidence of iron loading rather than an isolated inflammatory ferritin elevation. Genetic testing helps establish the underlying cause.',
    learningPoint: 'Haemochromatosis: high transferrin saturation, ferritin elevation, HFE C282Y and MCP joint arthropathy.',
    reference: 'EASL – Haemochromatosis clinical practice guideline',
    qaStatus: 'verified',
  },
  {
    id: 36,
    specialty: 'Gastroenterology and hepatology',
    subtopic: 'Autoimmune liver disease',
    difficulty: 'Moderate',
    title: 'Primary biliary cholangitis – diagnostic antibodies',
    vignette:
      'A 54-year-old woman presents with a one-year history of fatigue and generalised pruritus. She has recently developed dry eyes and a dry mouth.\n\nHer medical history includes autoimmune hypothyroidism.\n\nExamination reveals scratch marks but no jaundice or palpable hepatomegaly.\n\nInvestigations:\n• ALP: 390 U/L (30–130)\n• GGT: 310 U/L (0–55)\n• ALT: 48 U/L (0–45)\n• Bilirubin: 13 µmol/L (0–21)\n\nAbdominal ultrasound shows a normal calibre common bile duct with no obstructive lesion.',
    leadIn: 'Which autoantibody is most strongly associated with the likely diagnosis?',
    options: [
      {
        letter: 'A',
        text: 'Anti-smooth muscle antibody',
        rationale: 'Anti-smooth muscle antibodies are commonly associated with autoimmune hepatitis type 1.',
      },
      { letter: 'B', text: 'Antimitochondrial antibody M2' },
      {
        letter: 'C',
        text: 'Anti-liver kidney microsomal antibody type 1',
        rationale: 'Anti-LKM1 antibodies are associated with autoimmune hepatitis type 2.',
      },
      {
        letter: 'D',
        text: 'Anti-double-stranded DNA antibody',
        rationale: 'Anti-double-stranded DNA antibodies are strongly associated with systemic lupus erythematosus.',
      },
      {
        letter: 'E',
        text: 'Anti-centromere antibody',
        rationale:
          'Anti-centromere antibodies can occur in limited systemic sclerosis and in some patients with PBC, but they are not as diagnostically characteristic as AMA-M2.',
      },
    ],
    correctLetter: 'B',
    explanation:
      'Primary biliary cholangitis (PBC) is an autoimmune cholestatic liver disease causing progressive destruction of small intrahepatic bile ducts.\n\nIt predominantly affects middle-aged women and commonly presents with fatigue, pruritus and a cholestatic liver enzyme pattern.\n\nAntimitochondrial antibodies, particularly the M2 subtype, are strongly associated with PBC. In the appropriate setting, characteristic cholestatic biochemistry and positive AMA are usually sufficient for diagnosis without liver biopsy. Ursodeoxycholic acid is the standard initial disease-modifying treatment.',
    learningPoint: 'PBC: middle-aged woman, itching, raised ALP, positive AMA-M2 and small intrahepatic bile-duct disease.',
    reference: 'BSG/UK-PBC – Primary biliary cholangitis guideline',
    qaStatus: 'verified',
  },
  {
    id: 37,
    specialty: 'Gastroenterology and hepatology',
    subtopic: 'Upper gastrointestinal bleeding',
    difficulty: 'Moderate',
    title: 'Management of suspected oesophageal variceal bleeding',
    vignette:
      'A 61-year-old man with established liver cirrhosis presents with three episodes of large-volume haematemesis and melaena.\n\nExamination reveals jaundice, ascites and spider naevi. His blood pressure is 94/58 mmHg and heart rate is 118 beats/min.\n\nThe medical team initiates appropriate airway assessment, intravenous access, blood tests, fluid and blood product resuscitation as required, and urgent specialist input.\n\nOesophageal variceal bleeding is strongly suspected.',
    leadIn: 'Which additional treatment should be initiated before endoscopy?',
    options: [
      {
        letter: 'A',
        text: 'Intravenous proton pump inhibitor alone',
        rationale:
          'A proton pump inhibitor may be appropriate when peptic ulcer bleeding is suspected, but it does not replace vasoactive treatment and antibiotics for variceal bleeding.',
      },
      {
        letter: 'B',
        text: 'Oral propranolol immediately',
        rationale:
          'Non-selective beta-blockers have a role in prevention of variceal bleeding but should not be initiated as the immediate treatment for an unstable acute bleed.',
      },
      {
        letter: 'C',
        text: 'Tranexamic acid alone',
        rationale:
          'Tranexamic acid is not routinely recommended for acute upper gastrointestinal haemorrhage and does not address portal hypertension.',
      },
      { letter: 'D', text: 'Terlipressin and prophylactic antibiotics' },
      {
        letter: 'E',
        text: 'Oral lactulose as the principal bleeding treatment',
        rationale:
          'Lactulose may be used for hepatic encephalopathy but does not control active oesophageal variceal haemorrhage.',
      },
    ],
    correctLetter: 'D',
    explanation:
      'In suspected variceal haemorrhage, vasoactive treatment such as terlipressin should be started at presentation, alongside prophylactic antibiotic therapy.\n\nTerlipressin reduces portal venous inflow and pressure, helping control variceal haemorrhage. Antibiotic prophylaxis reduces bacterial infection and related complications in patients with cirrhosis and upper gastrointestinal bleeding.\n\nAfter resuscitation, urgent endoscopy is needed, with endoscopic band ligation for oesophageal varices where appropriate.',
    learningPoint: 'Suspected variceal bleed: resuscitate, start terlipressin and antibiotics, then urgent endoscopic haemostasis.',
    reference: 'NICE CG141 – Acute upper gastrointestinal bleeding',
    qaStatus: 'verified',
  },
  {
    id: 38,
    specialty: 'Gastroenterology and hepatology',
    subtopic: 'Oesophageal disease',
    difficulty: 'Easy',
    title: 'Progressive dysphagia – oesophageal motility disorder',
    vignette:
      'A 47-year-old woman presents with an 18-month history of progressive dysphagia affecting both solids and liquids from the onset of symptoms.\n\nShe describes regurgitation of undigested food, intermittent nocturnal coughing and a sensation that food becomes stuck behind her sternum. She has lost 3 kg over the last six months.\n\nUpper gastrointestinal endoscopy reveals a mildly dilated oesophagus containing retained food, with no obstructing tumour or stricture.\n\nA barium swallow demonstrates smooth tapering of the distal oesophagus with a bird-beak appearance.',
    leadIn: 'Which investigation is most appropriate to confirm the suspected diagnosis?',
    options: [
      {
        letter: 'A',
        text: '24-hour oesophageal pH monitoring',
        rationale:
          'Oesophageal pH monitoring assesses pathological acid reflux and is not the preferred confirmatory investigation for achalasia.',
      },
      {
        letter: 'B',
        text: 'Repeat barium swallow after six months',
        rationale:
          'A repeat barium swallow may document progression or treatment response but does not replace manometry for definitive physiological assessment.',
      },
      { letter: 'C', text: 'High-resolution oesophageal manometry' },
      {
        letter: 'D',
        text: 'CT pulmonary angiography',
        rationale:
          'CT pulmonary angiography investigates suspected pulmonary embolism and is unrelated to the presenting oesophageal symptoms.',
      },
      {
        letter: 'E',
        text: 'Gastric emptying scintigraphy',
        rationale:
          'Gastric emptying studies investigate gastroparesis rather than failure of oesophageal peristalsis and lower sphincter relaxation.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'The clinical history and barium swallow are characteristic of achalasia, an oesophageal motility disorder involving impaired lower oesophageal sphincter relaxation and loss of normal peristalsis.\n\nHigh-resolution oesophageal manometry is the diagnostic gold standard. It demonstrates abnormalities of oesophagogastric junction relaxation and oesophageal peristalsis, allowing classification of achalasia into physiological subtypes.\n\nEndoscopy remains important to exclude malignancy-related pseudoachalasia.',
    learningPoint: 'Dysphagia to liquids and solids from the beginning, with bird-beak narrowing, suggests achalasia; confirm with manometry.',
    reference: 'ACG – Diagnosis and management of achalasia',
    qaStatus: 'verified',
  },
  {
    id: 39,
    specialty: 'Gastroenterology and hepatology',
    subtopic: 'Pancreatic disease',
    difficulty: 'Difficult',
    title: 'Pancreatic fluid collection following acute pancreatitis',
    vignette:
      'A 53-year-old man is reviewed six weeks after an episode of acute interstitial oedematous pancreatitis caused by gallstones.\n\nHe has persistent mild epigastric discomfort and early satiety but is otherwise clinically well. He has no fever and his inflammatory markers have normalised.\n\nA contrast-enhanced CT scan demonstrates a 7 cm well-circumscribed fluid collection adjacent to the pancreatic body.\n\nThe collection has a clearly defined enhancing wall, homogeneous fluid attenuation and no internal solid debris. The pancreas enhances normally, and there was no evidence of pancreatic necrosis during his original admission.',
    leadIn: 'What is the most likely diagnosis?',
    options: [
      { letter: 'A', text: 'Pancreatic pseudocyst' },
      {
        letter: 'B',
        text: 'Walled-off pancreatic necrosis',
        rationale:
          'Walled-off necrosis develops after necrotising pancreatitis and contains necrotic tissue or debris within an encapsulated collection.',
      },
      {
        letter: 'C',
        text: 'Acute peripancreatic fluid collection',
        rationale:
          'An acute peripancreatic fluid collection occurs within the first four weeks of interstitial pancreatitis and lacks a mature, well-defined wall.',
      },
      {
        letter: 'D',
        text: 'Pancreatic abscess',
        rationale:
          'Pancreatic abscess is an older, imprecise term that is no longer a standard category in the revised Atlanta classification. There is also no evidence of infection here.',
      },
      {
        letter: 'E',
        text: 'Pancreatic cystic neoplasm',
        rationale:
          'A pancreatic cystic neoplasm is less likely given the clear temporal relationship with pancreatitis and the characteristic imaging features of a pseudocyst.',
      },
    ],
    correctLetter: 'A',
    explanation:
      'A pancreatic pseudocyst is a mature, encapsulated collection containing predominantly fluid with minimal or no necrotic material. It generally develops more than four weeks after an episode of interstitial oedematous pancreatitis.\n\nThe distinguishing features are the time course, a well-defined wall, homogeneous fluid content and absence of solid necrotic debris.\n\nThe revised Atlanta classification separates pseudocysts from walled-off necrosis, which contains necrotic pancreatic or peripancreatic tissue.',
    learningPoint: 'After four weeks, a walled collection with fluid alone is a pseudocyst; a collection with necrotic debris suggests walled-off necrosis.',
    reference: 'Revised Atlanta classification – Acute pancreatitis',
    qaStatus: 'verified',
  },
  {
    id: 40,
    specialty: 'Gastroenterology and hepatology',
    subtopic: 'Gastrointestinal oncology and genetics',
    difficulty: 'Difficult',
    title: 'Lynch syndrome – mismatch repair immunohistochemistry',
    vignette:
      'A 39-year-old man is diagnosed with right-sided colorectal adenocarcinoma. His mother developed endometrial cancer at 46 years of age, and his maternal uncle had colorectal cancer at 43 years of age.\n\nThe tumour undergoes routine mismatch repair immunohistochemistry, with the following results:\n• MLH1: retained expression\n• PMS2: retained expression\n• MSH2: loss of expression\n• MSH6: loss of expression\n\nLynch syndrome is suspected and the patient is referred for genetic counselling and appropriate germline testing.',
    leadIn: 'Which gene is the most likely underlying cause of this immunohistochemical pattern?',
    options: [
      {
        letter: 'A',
        text: 'APC',
        rationale:
          'APC mutations cause familial adenomatous polyposis and do not characteristically cause loss of MSH2/MSH6 expression.',
      },
      {
        letter: 'B',
        text: 'MLH1',
        rationale: 'MLH1 pathogenic variants commonly lead to combined loss of MLH1 and PMS2 rather than MSH2 and MSH6.',
      },
      {
        letter: 'C',
        text: 'PMS2',
        rationale: 'Isolated PMS2 defects typically cause loss of PMS2 staining while MLH1 is retained.',
      },
      {
        letter: 'D',
        text: 'MSH6',
        rationale:
          'MSH6 pathogenic variants typically cause isolated loss of MSH6 staining with MSH2 retained, rather than loss of both proteins.',
      },
      { letter: 'E', text: 'MSH2' },
    ],
    correctLetter: 'E',
    explanation:
      'Lynch syndrome is an inherited predisposition to colorectal and other cancers caused by pathogenic variants in DNA mismatch repair genes or, in certain cases, EPCAM deletions that inactivate MSH2.\n\nMSH2 forms a functional heterodimer with MSH6. Loss of MSH2 commonly results in loss of both MSH2 and MSH6 staining, because MSH6 becomes unstable without its binding partner.\n\nThis pattern strongly suggests an underlying MSH2 defect, although germline testing is required to establish the cause. Occasional EPCAM deletions or double somatic abnormalities can produce similar findings.',
    learningPoint: 'Loss of MSH2 and MSH6 suggests an MSH2-pathway defect; loss of MLH1 and PMS2 suggests an MLH1-pathway defect.',
    reference: 'GeneReviews – Lynch syndrome and mismatch repair genetics',
    qaStatus: 'verified',
  },
];
