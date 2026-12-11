import type { Question } from '../types';

export const QUESTIONS_PART_1: Question[] = [
  {
    id: 1,
    specialty: 'Cardiology',
    subtopic: 'Cardiac arrhythmias',
    difficulty: 'Easy',
    title: 'Palpitations and ambulatory ECG',
    vignette:
      'A 29-year-old woman presents with recurrent episodes of palpitations associated with dizziness. The episodes begin and terminate suddenly and usually last approximately 10 minutes. She has no significant medical history and her cardiovascular examination and resting 12-lead ECG are normal.\n\nA 48-hour ambulatory ECG demonstrates occasional atrial ectopic beats, isolated ventricular ectopic beats, nocturnal sinus bradycardia at 48 beats/min and an episode of regular narrow-complex tachycardia at 180 beats/min coinciding with her symptoms.',
    leadIn: 'Which finding is most likely to explain her presentation?',
    options: [
      {
        letter: 'A',
        text: 'Atrial ectopic beats',
        rationale:
          'Occasional atrial ectopic beats are common and often benign. They can cause isolated skipped beats but do not explain the documented sustained tachycardia.',
      },
      {
        letter: 'B',
        text: 'Ventricular ectopic beats',
        rationale:
          'Isolated ventricular ectopics can cause palpitations but are less likely to explain sustained, regular, narrow-complex tachycardia.',
      },
      {
        letter: 'C',
        text: 'Nocturnal sinus bradycardia',
        rationale:
          'A heart rate of 48 beats/min during sleep may be physiological, particularly in younger individuals.',
      },
      { letter: 'D', text: 'Paroxysmal supraventricular tachycardia' },
      { letter: 'E', text: 'Physiological sinus arrhythmia' },
    ],
    correctLetter: 'D',
    explanation:
      'The sudden onset and termination of palpitations, together with a regular narrow-complex tachycardia recorded during symptoms, are characteristic of paroxysmal supraventricular tachycardia (SVT). AV nodal re-entry tachycardia (AVNRT) is a common mechanism in otherwise healthy young adults.\n\nThe most important finding on ambulatory ECG monitoring is often the arrhythmia that correlates temporally with the patient’s symptoms, rather than an incidental abnormality.',
    reference:
      'ESC Guidelines for the management of supraventricular tachycardia (2019); ACC/AHA/HRS Bradycardia Guideline (2018).',
    qaStatus: 'needs_review',
    qaNote: 'Option E distractor rationale is blank in source PDF.',
  },
  {
    id: 2,
    specialty: 'Cardiology',
    subtopic: 'Conduction disorders',
    difficulty: 'Moderate',
    title: 'Nocturnal atrioventricular block',
    vignette:
      'A 41-year-old man undergoes ambulatory ECG monitoring following several episodes of lightheadedness. His resting ECG demonstrates normal sinus rhythm with a PR interval of 160 ms.\n\nOvernight monitoring reveals occasional episodes of progressive PR prolongation followed by a non-conducted P wave. His ventricular rate falls to 38 beats/min during sleep. There are no significant pauses or episodes of high-grade AV block. His daytime symptoms do not coincide with any rhythm abnormality.',
    leadIn: 'Which is the most appropriate next step?',
    options: [
      {
        letter: 'A',
        text: 'Immediate permanent pacemaker implantation',
        rationale:
          'Permanent pacing is generally reserved for symptomatic or clinically significant conduction disease, including non-reversible Mobitz II, high-grade or complete AV block.',
      },
      {
        letter: 'B',
        text: 'Start oral bisoprolol',
        rationale: 'Bisoprolol slows AV nodal conduction and may worsen bradycardia or AV block.',
      },
      { letter: 'C', text: 'Consider sleep-disordered breathing and assess symptom–rhythm correlation' },
      {
        letter: 'D',
        text: 'Start intravenous atropine',
        rationale: 'Atropine is for acute symptomatic bradycardia, not asymptomatic nocturnal Mobitz I.',
      },
      {
        letter: 'E',
        text: 'Refer for urgent electrophysiological ablation',
        rationale:
          'Catheter ablation treats selected tachyarrhythmias rather than physiological nocturnal AV nodal block.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'The ECG pattern describes Mobitz type I (Wenckebach) AV block. This usually occurs at the AV node and may be related to increased vagal tone during sleep.\n\nIsolated nocturnal bradycardia and nodal Mobitz I block without associated symptoms do not generally require permanent pacing. It is important to assess for sleep apnoea, reversible causes and any association between symptoms and arrhythmia.',
    reference: '2018 ACC/AHA/HRS Guideline on Bradycardia and Cardiac Conduction Delay.',
    qaStatus: 'needs_review',
    qaNote: 'In source PDF, ablation rationale appeared under D instead of E.',
  },
  {
    id: 3,
    specialty: 'Cardiology',
    subtopic: 'Ischaemic heart disease',
    difficulty: 'Moderate',
    title: 'Persistent ST elevation following myocardial infarction',
    vignette:
      'A 68-year-old man presents with increasing exertional breathlessness. Five months previously, he sustained a large anterior ST-elevation myocardial infarction treated with primary coronary intervention.\n\nExamination reveals a displaced apex beat and a soft apical pansystolic murmur. His ECG demonstrates deep Q waves and persistent ST-segment elevation in leads V2–V5, unchanged from a tracing obtained six weeks earlier. Serial troponin concentrations show no significant rise.',
    leadIn: 'Which diagnosis best explains these findings?',
    options: [
      {
        letter: 'A',
        text: 'Acute recurrent anterior myocardial infarction',
        rationale:
          'A new infarction usually involves new symptoms, evolving ECG changes and a dynamic troponin rise. The stable ECG pattern makes this less likely.',
      },
      {
        letter: 'B',
        text: 'Acute pericarditis',
        rationale:
          'Acute pericarditis classically causes widespread ST elevation, often with PR depression, rather than persistent regional elevation with established Q waves.',
      },
      { letter: 'C', text: 'Left ventricular aneurysm' },
      { letter: 'D', text: 'Aortic dissection' },
      {
        letter: 'E',
        text: 'Acute pulmonary embolism',
        rationale:
          'Pulmonary embolism may cause right-heart strain and tachycardia but would not typically produce this chronic anterior ECG pattern.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'A left ventricular aneurysm is a recognised late complication of a large transmural myocardial infarction, particularly involving the anterior wall.\n\nPersistent ST elevation in leads corresponding to established pathological Q waves, together with a previous anterior infarction and a displaced apex beat, strongly suggests a left ventricular aneurysm. Complications include heart failure, ventricular arrhythmias and mural thrombus formation. Echocardiography would help confirm the diagnosis.',
    reference:
      'ESC STEMI Guidelines (2017); Left Ventricular Aneurysm, StatPearls; review of STEMI mimics (2024).',
    qaStatus: 'needs_review',
    qaNote: 'Source PDF placed PE rationale under D (Aortic dissection) and left E blank.',
  },
  {
    id: 4,
    specialty: 'Cardiology',
    subtopic: 'Ventricular arrhythmias',
    difficulty: 'Difficult',
    title: 'Recurrent syncope after myocardial infarction',
    vignette:
      'A 74-year-old man is admitted following three episodes of sudden loss of consciousness over the previous fortnight. Each episode lasted less than one minute, with rapid recovery and no prolonged confusion.\n\nHe sustained an extensive anterior myocardial infarction six years ago. Echocardiography demonstrates a dilated left ventricle with an ejection fraction of 28% and an akinetic anterior wall. His resting ECG shows sinus rhythm with anterior Q waves.',
    leadIn: 'Which is the most likely underlying cause of his collapse?',
    options: [
      {
        letter: 'A',
        text: 'Vasovagal syncope',
        rationale:
          'Vasovagal syncope commonly has triggers and a prodrome such as warmth, nausea or prolonged standing, which are not described.',
      },
      {
        letter: 'B',
        text: 'Generalised tonic-clonic seizure',
        rationale:
          'Epilepsy may cause prolonged postictal confusion, tongue biting or tonic-clonic movements. The rapid recovery and cardiac history favour an arrhythmia.',
      },
      {
        letter: 'C',
        text: 'Transient ischaemic attack',
        rationale:
          'A transient ischaemic attack usually causes focal neurological deficits and rarely presents as isolated transient loss of consciousness.',
      },
      { letter: 'D', text: 'Sustained monomorphic ventricular tachycardia' },
      { letter: 'E', text: 'Orthostatic hypotension' },
    ],
    correctLetter: 'D',
    explanation:
      'Previous myocardial infarction creates myocardial scar tissue that can form the substrate for re-entry circuits, producing sustained monomorphic ventricular tachycardia (VT).\n\nSevere left ventricular systolic dysfunction and recurrent sudden syncope with rapid recovery should raise strong suspicion of a malignant ventricular arrhythmia. This patient requires urgent cardiac assessment and monitoring, with consideration of defibrillator therapy depending on the full clinical findings.',
    reference:
      '2022 ESC Guidelines for Ventricular Arrhythmias and Prevention of Sudden Cardiac Death; 2018 ESC Syncope Guidelines.',
    qaStatus: 'needs_review',
    qaNote: 'Option E distractor rationale is blank in source PDF.',
  },
  {
    id: 5,
    specialty: 'Cardiology',
    subtopic: 'Cardiac haemodynamics',
    difficulty: 'Difficult',
    title: 'Haemodynamic measurements following myocardial infarction',
    vignette:
      'A 61-year-old man is admitted with an inferior ST-elevation myocardial infarction. Shortly after admission, he develops hypotension and oliguria.\n\nExamination reveals elevated jugular venous pressure and clear lung fields. A pulmonary artery catheter records:\n• Mean right atrial pressure: 19 mmHg\n• Pulmonary capillary wedge pressure: 7 mmHg\n• Cardiac index: 1.7 L/min/m²',
    leadIn: 'Which is the most likely diagnosis?',
    options: [
      {
        letter: 'A',
        text: 'Acute left ventricular failure',
        rationale:
          'Predominant left ventricular failure would usually increase pulmonary capillary wedge pressure and may cause pulmonary oedema.',
      },
      {
        letter: 'B',
        text: 'Acute severe mitral regurgitation',
        rationale:
          'Acute severe mitral regurgitation typically raises left atrial and wedge pressure, often producing large V waves.',
      },
      {
        letter: 'C',
        text: 'Hypovolaemic shock',
        rationale: 'Hypovolaemia would generally lower both right atrial and pulmonary wedge pressures.',
      },
      {
        letter: 'D',
        text: 'Cardiac tamponade',
        rationale:
          'Cardiac tamponade typically produces elevated and approximately equalised diastolic filling pressures, rather than a markedly higher right atrial than wedge pressure.',
      },
      { letter: 'E', text: 'Right ventricular infarction' },
    ],
    correctLetter: 'E',
    explanation:
      'Right ventricular infarction causes impaired right ventricular pumping, producing elevated right atrial pressure, reduced forward flow to the left ventricle and a low cardiac output.\n\nThe combination of hypotension, elevated JVP, clear lung fields and a disproportionately elevated right atrial pressure relative to wedge pressure is strongly suggestive of right ventricular infarction. It commonly accompanies inferior myocardial infarction.',
    reference:
      'Right Ventricular Myocardial Infarction: From Pathophysiology to Prognosis (2013); ESC STEMI Guidelines.',
    qaStatus: 'verified',
  },
  {
    id: 6,
    specialty: 'Cardiology',
    subtopic: 'Atrial fibrillation',
    difficulty: 'Moderate',
    title: 'Pharmacological cardioversion of atrial fibrillation',
    vignette:
      'A 34-year-old woman presents with a six-hour history of palpitations. Her ECG confirms atrial fibrillation with a ventricular rate of 145 beats/min.\n\nShe is haemodynamically stable with a blood pressure of 125/78 mmHg. She has no history of structural heart disease, and a recent echocardiogram demonstrated normal left ventricular function. There is no evidence of myocardial ischaemia or ventricular pre-excitation.\n\nFollowing appropriate clinical assessment, pharmacological cardioversion is considered.',
    leadIn: 'Which drug is most appropriate to restore sinus rhythm?',
    options: [
      {
        letter: 'A',
        text: 'Adenosine',
        rationale:
          'Adenosine briefly blocks AV nodal conduction and is used principally for AV node-dependent SVT. It does not reliably terminate AF.',
      },
      {
        letter: 'B',
        text: 'Digoxin',
        rationale:
          'Digoxin slows ventricular response through AV nodal effects but does not reliably restore sinus rhythm.',
      },
      {
        letter: 'C',
        text: 'Bisoprolol',
        rationale: 'Bisoprolol is primarily used for ventricular rate control, not pharmacological conversion to sinus rhythm.',
      },
      { letter: 'D', text: 'Flecainide' },
      { letter: 'E', text: 'Verapamil' },
    ],
    correctLetter: 'D',
    explanation:
      'Flecainide is a class Ic antiarrhythmic that blocks fast sodium channels and can be used for pharmacological cardioversion in selected patients without significant structural or ischaemic heart disease.\n\nIt is particularly useful in recent-onset atrial fibrillation. Appropriate patient selection, monitoring, anticoagulation assessment and AV nodal blockade where indicated are important.',
    reference: 'NICE NG196, Atrial Fibrillation: Diagnosis and Management; 2024 ESC AF Guidelines.',
    qaStatus: 'needs_review',
    qaNote: 'Option E distractor rationale is blank in source PDF.',
  },
  {
    id: 7,
    specialty: 'Cardiology',
    subtopic: 'Cardiovascular pharmacology',
    difficulty: 'Easy',
    title: 'Antiplatelet therapy after coronary stenting',
    vignette:
      'A 59-year-old man undergoes percutaneous coronary intervention with a drug-eluting stent following an acute coronary syndrome. He is discharged on aspirin and clopidogrel as part of dual antiplatelet therapy.',
    leadIn: 'Which mechanism best describes the antiplatelet action of clopidogrel?',
    options: [
      {
        letter: 'A',
        text: 'Irreversible inhibition of platelet cyclo-oxygenase-1',
        rationale: 'Aspirin irreversibly inhibits cyclo-oxygenase-1 and reduces thromboxane A2 synthesis.',
      },
      {
        letter: 'B',
        text: 'Direct inhibition of thrombin',
        rationale:
          'Direct thrombin inhibitors, such as dabigatran, act on the coagulation cascade rather than the platelet P2Y12 receptor.',
      },
      { letter: 'C', text: 'Irreversible inhibition of the platelet P2Y12 ADP receptor' },
      { letter: 'D', text: 'Direct inhibition of glycoprotein IIb/IIIa receptors' },
      {
        letter: 'E',
        text: 'Activation of antithrombin III',
        rationale: 'Unfractionated heparin and low-molecular-weight heparins enhance antithrombin activity.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'Clopidogrel is a thienopyridine prodrug. Its active metabolite irreversibly inhibits the platelet P2Y12 receptor, preventing ADP-mediated platelet activation and reducing downstream activation of glycoprotein IIb/IIIa receptors.\n\nThis inhibits platelet aggregation for the remaining lifespan of the affected platelets, typically around 7–10 days.',
    reference: 'Clopidogrel prescribing information (DailyMed); NICE NG185, Acute Coronary Syndromes.',
    qaStatus: 'needs_review',
    qaNote: 'Source PDF placed heparin rationale under D and left E blank.',
  },
  {
    id: 8,
    specialty: 'Cardiology',
    subtopic: 'Cardiovascular physiology',
    difficulty: 'Difficult',
    title: 'Valsalva manoeuvre and cardiovascular physiology',
    vignette:
      'A healthy 23-year-old volunteer performs a Valsalva manoeuvre during an autonomic function test. He is asked to maintain forced expiration against a closed glottis for 15 seconds.\n\nImmediately after the onset of straining, a brief rise in arterial blood pressure is recorded before a subsequent fall during continued straining.',
    leadIn: 'What is the principal mechanism responsible for the initial rise in arterial blood pressure?',
    options: [
      {
        letter: 'A',
        text: 'Reflex increase in sympathetic vascular tone',
        rationale:
          'Sympathetic vasoconstriction contributes mainly to later phase II compensation rather than the immediate phase I pressure rise.',
      },
      {
        letter: 'B',
        text: 'Sudden increase in venous return',
        rationale:
          'Sustained positive intrathoracic pressure reduces venous return, although an initial mechanical redistribution of thoracic blood occurs.',
      },
      { letter: 'C', text: 'Mechanical compression of the thoracic aorta and displacement of blood from the thorax' },
      {
        letter: 'D',
        text: 'Reflex tachycardia caused by arterial baroreceptor unloading',
        rationale:
          'Reduced ventricular filling during continued straining contributes to the subsequent fall in stroke volume and blood pressure.',
      },
      { letter: 'E', text: 'Increased left ventricular filling during sustained straining' },
    ],
    correctLetter: 'C',
    explanation:
      'Phase I of the Valsalva manoeuvre occurs at the onset of straining. The abrupt rise in intrathoracic pressure mechanically compresses the thoracic vessels, causing a brief increase in arterial blood pressure.\n\nDuring early phase II, sustained positive intrathoracic pressure reduces venous return, lowering stroke volume and blood pressure. Reflex tachycardia and sympathetic vasoconstriction then develop.',
    reference: 'ESC Syncope Practical Instructions (2018), Valsalva Manoeuvre; StatPearls, Valsalva Maneuver.',
    qaStatus: 'needs_review',
    qaNote: 'Option E distractor rationale is blank in source PDF.',
  },
  {
    id: 9,
    specialty: 'Cardiology',
    subtopic: 'Cardiovascular pharmacology',
    difficulty: 'Moderate',
    title: 'Hypertension management in a patient taking lithium',
    vignette:
      'A 45-year-old woman with bipolar disorder, controlled on long-term lithium therapy, is reviewed following repeated elevated blood pressure measurements.\n\nHer average home blood pressure is 157/96 mmHg. Renal function and electrolytes are normal. She has no diabetes, heart failure or other significant medical history. She requires initiation of antihypertensive treatment.',
    leadIn: 'Which of the following is the most appropriate option?',
    options: [
      { letter: 'A', text: 'Amlodipine' },
      { letter: 'B', text: 'Bendroflumethiazide' },
      {
        letter: 'C',
        text: 'Ramipril',
        rationale:
          'ACE inhibitors may reduce lithium clearance and precipitate lithium accumulation and toxicity.',
      },
      {
        letter: 'D',
        text: 'Losartan',
        rationale:
          'Angiotensin receptor blockers can also increase lithium concentrations and require particular caution.',
      },
      {
        letter: 'E',
        text: 'Spironolactone',
        rationale:
          'Spironolactone may alter lithium clearance and electrolyte balance and is not the appropriate first-line choice here.',
      },
    ],
    correctLetter: 'A',
    explanation:
      'Amlodipine, a dihydropyridine calcium-channel blocker, is an appropriate option in a patient taking lithium because it avoids the important lithium-clearance interactions associated with thiazide diuretics and renin–angiotensin system blockers.\n\nAlthough an ACE inhibitor or ARB would often be considered first-line for hypertension in a patient under 55, lithium therapy significantly changes the risk–benefit assessment. The combination still requires clinical review and monitoring.',
    reference:
      'NICE NG136, Hypertension in Adults; NHS, Taking Lithium with Other Medicines; NHS Lithium Shared Care Guidance.',
    qaStatus: 'needs_review',
    qaNote: 'Source PDF shifted C/D/E rationales up to B/C/D and left Bendroflumethiazide without its thiazide rationale.',
  },
  {
    id: 10,
    specialty: 'Cardiology',
    subtopic: 'Cardiac emergencies',
    difficulty: 'Difficult',
    title: 'Haemodynamic consequences of cardiac tamponade',
    vignette:
      'A 64-year-old woman is admitted with sudden worsening breathlessness, dizziness and hypotension. She has a history of metastatic breast cancer.\n\nExamination reveals a blood pressure of 82/54 mmHg, heart rate of 118 beats/min, elevated JVP and muffled heart sounds. Bedside echocardiography reveals a large pericardial effusion with right ventricular diastolic collapse.',
    leadIn: 'Which haemodynamic finding is most characteristic of the underlying condition?',
    options: [
      {
        letter: 'A',
        text: 'Markedly reduced right atrial pressure',
        rationale: 'Right atrial pressure is typically elevated because cardiac filling is restricted.',
      },
      {
        letter: 'B',
        text: 'Elevated pulmonary wedge pressure with low right atrial pressure',
        rationale:
          'Isolated elevation of wedge pressure with low right atrial pressure suggests a predominantly left-sided problem rather than tamponade.',
      },
      { letter: 'C', text: 'Equalisation of right-sided and left-sided diastolic filling pressures' },
      {
        letter: 'D',
        text: 'Increased left ventricular stroke volume during inspiration',
        rationale: 'During inspiration in tamponade, left ventricular stroke volume falls (pulsus paradoxus).',
      },
      {
        letter: 'E',
        text: 'Prominent unrestricted early ventricular filling',
        rationale:
          'Early ventricular filling is restricted by increased pericardial pressure; a blunted y descent may be seen in the JVP.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'Cardiac tamponade occurs when increased intrapericardial pressure impairs cardiac filling. As pericardial pressure rises, the diastolic filling pressures of the cardiac chambers become elevated and tend towards equalisation.\n\nThis causes reduced ventricular preload and cardiac output, producing hypotension and compensatory tachycardia. The echocardiographic finding of right ventricular diastolic collapse strongly supports tamponade physiology. Urgent drainage is generally required in haemodynamically significant tamponade.',
    reference:
      'ESC Pericardial Diseases Guidelines (2015); Tamponade: Hemodynamic and Echocardiographic Diagnosis (CHEST, 2017).',
    qaStatus: 'needs_review',
    qaNote: 'In source PDF, early ventricular filling rationale appeared under D instead of E.',
  },
  {
    id: 11,
    specialty: 'Respiratory medicine',
    subtopic: 'Asthma',
    difficulty: 'Easy',
    title: 'Initial treatment of newly diagnosed asthma',
    vignette:
      'A 26-year-old woman presents to her GP with intermittent wheezing, chest tightness and a dry cough, particularly during the night and following exercise.\n\nShe has no significant past medical history and is a non-smoker. Her examination is normal. Investigations confirm a diagnosis of asthma. She experiences symptoms approximately twice a week and has never required hospital admission for an asthma exacerbation.',
    leadIn: 'Which is the most appropriate initial inhaled treatment according to current UK guidance?',
    options: [
      {
        letter: 'A',
        text: 'Salbutamol inhaler alone, when required',
        rationale:
          'SABA-only treatment is no longer recommended for newly diagnosed asthma because it does not address underlying airway inflammation.',
      },
      { letter: 'B', text: 'Low-dose inhaled corticosteroid/formoterol combination, when required' },
      { letter: 'C', text: 'High-dose inhaled corticosteroid twice daily' },
      {
        letter: 'D',
        text: 'Montelukast as monotherapy',
        rationale:
          'Montelukast may have an adjunctive role in selected patients but is not the recommended first-line monotherapy.',
      },
      {
        letter: 'E',
        text: 'Salmeterol as monotherapy',
        rationale:
          'LABA monotherapy in asthma is unsafe because it does not treat underlying airway inflammation and is associated with increased risk of serious asthma-related outcomes.',
      },
    ],
    correctLetter: 'B',
    explanation:
      'The 2024 BTS/NICE/SIGN guidance recommends as-needed low-dose inhaled corticosteroid (ICS)/formoterol as the initial treatment for people aged 12 years and over with newly diagnosed asthma.\n\nThis is known as anti-inflammatory reliever (AIR) therapy. Formoterol provides rapid bronchodilation while the inhaled corticosteroid treats airway inflammation, reducing the risk of severe exacerbations compared with SABA-only treatment.\n\nThis represents an important change from older examination materials that recommended salbutamol alone for intermittent asthma.',
    reference: 'BTS/NICE/SIGN NG245 (2024) – Asthma management',
    qaStatus: 'needs_review',
    qaNote: 'Source PDF shifted D/E rationales up to C/D and left E blank.',
  },
  {
    id: 12,
    specialty: 'Respiratory medicine',
    subtopic: 'COPD and respiratory failure',
    difficulty: 'Moderate',
    title: 'Acute respiratory failure in COPD',
    vignette:
      'A 72-year-old man with severe COPD is admitted with increasing shortness of breath, a productive cough and wheezing. He has received controlled oxygen, nebulised bronchodilators, systemic corticosteroids and appropriate antibiotics.\n\nAfter 60 minutes of optimal medical treatment, his respiratory rate remains 29 breaths/min and he is alert and cooperative.\n\nArterial blood gases on 28% oxygen are:\n• pH: 7.28\n• PaCO₂: 8.4 kPa\n• PaO₂: 7.9 kPa\n• HCO₃⁻: 29 mmol/L',
    leadIn: 'What is the most appropriate next step?',
    options: [
      {
        letter: 'A',
        text: 'Increase oxygen to 15 L/min via a non-rebreather mask',
        rationale:
          'Uncontrolled high-concentration oxygen may worsen hypercapnia and acidosis in susceptible patients.',
      },
      {
        letter: 'B',
        text: 'Continue current treatment without additional respiratory support',
        rationale:
          'Persistent acidosis after optimal treatment is an indication for ventilatory support rather than simply continued observation.',
      },
      { letter: 'C', text: 'Initiate non-invasive ventilation' },
      { letter: 'D', text: 'Administer intravenous furosemide' },
      {
        letter: 'E',
        text: 'Proceed directly to invasive mechanical ventilation',
        rationale:
          'Immediate intubation is not automatically required at this pH in an alert, cooperative patient. It becomes appropriate if NIV is contraindicated or fails, or if the patient deteriorates.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'This patient has persistent acute-on-chronic hypercapnic respiratory failure with respiratory acidosis, demonstrated by pH 7.28 and PaCO₂ 8.4 kPa.\n\nNon-invasive ventilation (NIV), usually bilevel positive airway pressure, is indicated when pH is below 7.35 and PaCO₂ exceeds 6.5 kPa despite optimal initial medical therapy.\n\nNIV improves alveolar ventilation, reduces respiratory muscle workload and can reduce the need for intubation. Oxygen should be controlled, generally targeting saturations of 88–92%. The patient requires close monitoring and an escalation plan.',
    reference: 'BTS/ICS – Acute hypercapnic respiratory failure; BTS COPD pathway (2026)',
    qaStatus: 'needs_review',
    qaNote: 'Source PDF placed invasive ventilation rationale under D (furosemide).',
  },
  {
    id: 13,
    specialty: 'Respiratory medicine',
    subtopic: 'Pulmonary embolism',
    difficulty: 'Moderate',
    title: 'Investigating suspected pulmonary embolism',
    vignette:
      'A 48-year-old woman presents with sudden pleuritic chest pain and shortness of breath. She had a right total knee replacement two weeks previously.\n\nHer heart rate is 112 beats/min, respiratory rate is 24 breaths/min and oxygen saturation is 94% on room air. Examination reveals right calf swelling and tenderness.\n\nHer chest X-ray is normal. She is haemodynamically stable and has normal renal function. The clinical team calculates a two-level pulmonary embolism Wells score of 7.5.',
    leadIn: 'What is the most appropriate next investigation?',
    options: [
      {
        letter: 'A',
        text: 'D-dimer blood test',
        rationale:
          'D-dimer is primarily used to help exclude PE in patients with an unlikely Wells score. It should not delay imaging in this high-probability patient.',
      },
      {
        letter: 'B',
        text: 'Repeat chest X-ray after six hours',
        rationale:
          'A normal chest X-ray does not exclude PE, and repeating it would not reliably establish the diagnosis.',
      },
      {
        letter: 'C',
        text: 'Transthoracic echocardiogram',
        rationale:
          'Echocardiography may identify right ventricular strain, particularly in unstable PE, but is not the first-line definitive investigation in this stable patient.',
      },
      { letter: 'D', text: 'CT pulmonary angiography' },
      { letter: 'E', text: 'Compression ultrasound of both legs as the sole investigation' },
    ],
    correctLetter: 'D',
    explanation:
      'A two-level Wells score greater than 4 indicates that pulmonary embolism is likely. NICE NG158 recommends immediate CT pulmonary angiography (CTPA) in a patient with suspected PE and a likely Wells score, unless contraindicated.\n\nCTPA directly visualises thrombus within the pulmonary arteries. If imaging cannot be performed immediately, interim therapeutic anticoagulation should be offered when appropriate while awaiting imaging.',
    reference: 'NICE NG158 – Venous thromboembolic diseases',
    qaStatus: 'needs_review',
    qaNote: 'Option E distractor rationale is blank in source PDF.',
  },
  {
    id: 14,
    specialty: 'Respiratory medicine',
    subtopic: 'Pleural disease',
    difficulty: 'Difficult',
    title: 'Management of a complicated parapneumonic effusion',
    vignette:
      'A 65-year-old man is admitted with a six-day history of fever, productive cough and right-sided pleuritic chest pain. His temperature is 38.6°C, heart rate 112 beats/min and CRP 245 mg/L.\n\nChest X-ray reveals right lower-zone consolidation with a moderate pleural effusion. Thoracic ultrasound confirms a safely accessible fluid collection. Diagnostic aspiration demonstrates:\n• Pleural fluid pH: 7.09\n• Glucose: 2.1 mmol/L\n• LDH: 1,450 U/L\n• Gram stain: no organisms seen\n\nHe has commenced intravenous antibiotics.',
    leadIn: 'What is the most appropriate additional management?',
    options: [
      {
        letter: 'A',
        text: 'Continue antibiotics alone and repeat chest X-ray in one week',
        rationale: 'Antibiotics alone are insufficient when drainage is indicated by the pleural fluid findings.',
      },
      {
        letter: 'B',
        text: 'Commence oral prednisolone',
        rationale: 'Corticosteroids do not replace antibiotics and drainage for pleural infection.',
      },
      {
        letter: 'C',
        text: 'Perform therapeutic thoracentesis only and discharge if symptoms improve',
        rationale: 'A single aspiration may not provide adequate drainage of an infected pleural collection.',
      },
      {
        letter: 'D',
        text: 'Arrange immediate surgical decortication',
        rationale:
          'Surgery may be considered for persistent infection or failed medical management, but is not generally the first intervention in this stable patient.',
      },
      { letter: 'E', text: 'Insert an ultrasound-guided intercostal chest drain' },
    ],
    correctLetter: 'E',
    explanation:
      'A pleural fluid pH of 7.09 is strongly suggestive of a complicated parapneumonic effusion or pleural infection requiring drainage.\n\nThe 2023 BTS pleural guidelines recommend intercostal drainage when pleural fluid pH is 7.2 or lower, provided there is a safely accessible fluid collection.\n\nThe low glucose and markedly elevated LDH provide further support. A negative Gram stain does not exclude pleural infection. Initial management generally consists of antibiotics and small-bore chest drainage, with further treatment guided by clinical response.',
    reference: 'BTS Guideline for Pleural Disease (2023)',
    qaStatus: 'verified',
  },
  {
    id: 15,
    specialty: 'Respiratory medicine',
    subtopic: 'Interstitial lung disease',
    difficulty: 'Moderate',
    title: 'Diagnosis of interstitial lung disease',
    vignette:
      'A 71-year-old man presents with an 18-month history of progressive exertional breathlessness and a persistent dry cough.\n\nHe is a former smoker with a 15-pack-year history. There is no history of occupational dust exposure, relevant medication use, autoimmune disease or bird exposure.\n\nExamination reveals bilateral basal fine end-inspiratory crackles and digital clubbing.\n\nPulmonary function tests show a restrictive pattern with reduced total lung capacity and transfer factor.\n\nHigh-resolution CT demonstrates predominantly basal and subpleural reticulation, traction bronchiectasis and honeycombing.',
    leadIn: 'What is the most likely diagnosis?',
    options: [
      {
        letter: 'A',
        text: 'Pulmonary sarcoidosis',
        rationale:
          'Sarcoidosis more commonly causes hilar or mediastinal lymphadenopathy and may demonstrate upper or middle-lung predominant nodular changes.',
      },
      { letter: 'B', text: 'Idiopathic pulmonary fibrosis' },
      { letter: 'C', text: 'Chronic hypersensitivity pneumonitis' },
      {
        letter: 'D',
        text: 'Lymphangioleiomyomatosis',
        rationale:
          'Lymphangioleiomyomatosis predominantly affects women and causes diffuse thin-walled lung cysts rather than basal honeycombing.',
      },
      {
        letter: 'E',
        text: 'Silicosis',
        rationale:
          'Silicosis is associated with crystalline silica exposure and typically causes upper-lobe nodules and sometimes eggshell calcification of lymph nodes.',
      },
    ],
    correctLetter: 'B',
    explanation:
      'The clinical history and HRCT demonstrate a classic usual interstitial pneumonia (UIP) pattern, characterised by basal and subpleural fibrosis, reticulation, traction bronchiectasis and honeycombing.\n\nIn the absence of an identifiable alternative cause, this is highly suggestive of idiopathic pulmonary fibrosis (IPF). IPF typically presents in older adults with progressive breathlessness, dry cough and fine inspiratory crackles. Diagnosis requires exclusion of other causes of fibrotic interstitial lung disease, often through multidisciplinary review.',
    reference: 'ATS/ERS/JRS/ALAT – IPF and progressive pulmonary fibrosis (2022)',
    qaStatus: 'needs_review',
    qaNote: 'Source PDF shifted D/E rationales up to C/D and left E blank.',
  },
  {
    id: 16,
    specialty: 'Respiratory medicine',
    subtopic: 'Allergic and fungal lung disease',
    difficulty: 'Difficult',
    title: 'Asthma with recurrent pulmonary infiltrates',
    vignette:
      'A 38-year-old woman with long-standing asthma presents with worsening cough, wheeze and intermittent expectoration of thick brown mucus plugs.\n\nShe has experienced several episodes of pulmonary infiltrates over the previous year, which have improved following courses of corticosteroids.\n\nInvestigations reveal:\n• Eosinophils: 0.95 × 10⁹/L\n• Total serum IgE: 1,650 IU/mL\n• Aspergillus fumigatus-specific IgE: elevated\n• HRCT: central bronchiectasis and mucus plugging',
    leadIn: 'Which is the most likely diagnosis?',
    options: [
      { letter: 'A', text: 'Allergic bronchopulmonary aspergillosis' },
      { letter: 'B', text: 'Invasive pulmonary aspergillosis' },
      {
        letter: 'C',
        text: 'Eosinophilic granulomatosis with polyangiitis',
        rationale:
          'EGPA is associated with asthma and eosinophilia but often has systemic vasculitic manifestations such as neuropathy, sinus disease or renal involvement.',
      },
      {
        letter: 'D',
        text: 'Chronic pulmonary aspergillosis',
        rationale:
          'Chronic pulmonary aspergillosis more typically involves persistent cavities, fungal balls or pleural thickening in patients with pre-existing lung disease.',
      },
      {
        letter: 'E',
        text: 'Cryptogenic organising pneumonia',
        rationale:
          'Organising pneumonia may cause recurrent pulmonary opacities but does not explain the characteristic Aspergillus sensitisation, raised IgE and mucus plugging.',
      },
    ],
    correctLetter: 'A',
    explanation:
      'Allergic bronchopulmonary aspergillosis (ABPA) is an immune-mediated hypersensitivity condition associated with Aspergillus, particularly in patients with asthma or cystic fibrosis.\n\nCharacteristic findings include asthma, elevated total IgE, Aspergillus-specific IgE, eosinophilia, mucus plugging, recurrent or fleeting pulmonary infiltrates and bronchiectasis.\n\nThe 2024 ISHAM criteria use a total IgE threshold of at least 500 IU/mL as part of the diagnostic framework, together with evidence of Aspergillus sensitisation and additional supporting findings. This patient has multiple characteristic features.',
    reference: 'ISHAM Working Group – Revised ABPA guidelines (2024)',
    qaStatus: 'needs_review',
    qaNote: 'Source PDF shifted C/D/E rationales up to B/C/D and left E blank.',
  },
  {
    id: 17,
    specialty: 'Respiratory medicine',
    subtopic: 'Pneumothorax',
    difficulty: 'Moderate',
    title: 'Management of primary spontaneous pneumothorax',
    vignette:
      'A 22-year-old man presents to the emergency department with mild left-sided pleuritic chest discomfort, which developed suddenly while watching television.\n\nHe is otherwise healthy with no history of lung disease. He is comfortable at rest and has no significant breathlessness.\n\nObservations:\n• Heart rate: 78 beats/min\n• Blood pressure: 124/76 mmHg\n• Respiratory rate: 16 breaths/min\n• Oxygen saturation: 99% on room air\n\nChest X-ray demonstrates a left-sided primary spontaneous pneumothorax measuring approximately 3.5 cm at the apex. There are no features of tension or physiological compromise. He has reliable access to follow-up.',
    leadIn: 'According to BTS 2023 guidance, which management option is appropriate?',
    options: [
      {
        letter: 'A',
        text: 'Administer high-flow oxygen at 15 L/min irrespective of saturation',
        rationale: 'High-concentration oxygen is not routinely required in a normally oxygenated, stable patient.',
      },
      {
        letter: 'B',
        text: 'Insert a large-bore intercostal drain immediately because of the pneumothorax size',
        rationale:
          'A large pneumothorax does not automatically require a chest drain under the 2023 BTS recommendations.',
      },
      {
        letter: 'C',
        text: 'Perform immediate needle decompression in the second intercostal space',
        rationale:
          'Emergency needle decompression is indicated for suspected tension pneumothorax, not an uncomplicated stable pneumothorax.',
      },
      { letter: 'D', text: 'Consider conservative management with observation, safety-netting and arranged follow-up' },
      { letter: 'E', text: 'Arrange immediate surgical pleurodesis' },
    ],
    correctLetter: 'D',
    explanation:
      'The 2023 BTS guidelines state that conservative management can be considered for adults with primary spontaneous pneumothorax who are asymptomatic or minimally symptomatic and have no physiological compromise, regardless of pneumothorax size.\n\nThis is an important change from traditional size-based approaches. This patient is stable, minimally symptomatic and suitable for a conservative pathway with appropriate assessment, safety-netting and follow-up. Ambulatory management is another option in suitable settings.',
    reference: 'BTS Guideline for Pleural Disease (2023)',
    qaStatus: 'verified',
  },
  {
    id: 18,
    specialty: 'Respiratory medicine',
    subtopic: 'Lung cancer',
    difficulty: 'Easy',
    title: 'Paraneoplastic syndrome associated with lung cancer',
    vignette:
      'A 67-year-old man presents with a three-month history of persistent cough, weight loss and increasing fatigue. He has smoked 30 cigarettes daily for 40 years.\n\nChest CT demonstrates a centrally located right hilar mass with mediastinal lymphadenopathy.\n\nBlood investigations reveal:\n• Serum sodium: 119 mmol/L\n• Serum osmolality: 257 mOsm/kg\n• Urine osmolality: 485 mOsm/kg\n• Urine sodium: 56 mmol/L\n\nHe is clinically euvolaemic, with normal renal, thyroid and adrenal function.',
    leadIn: 'Which histological type of lung cancer is most strongly associated with these biochemical findings?',
    options: [
      {
        letter: 'A',
        text: 'Squamous cell carcinoma',
        rationale:
          'Squamous cell carcinoma is more classically associated with ectopic parathyroid hormone-related peptide production, causing hypercalcaemia.',
      },
      {
        letter: 'B',
        text: 'Adenocarcinoma',
        rationale: 'Adenocarcinoma is commonly peripheral and is less strongly associated with SIADH.',
      },
      { letter: 'C', text: 'Small cell lung carcinoma' },
      { letter: 'D', text: 'Large cell carcinoma' },
      {
        letter: 'E',
        text: 'Pulmonary carcinoid tumour',
        rationale:
          'Pulmonary carcinoid tumours are neuroendocrine tumours and may occasionally produce hormones, but small cell lung carcinoma is much more strongly associated with SIADH.',
      },
    ],
    correctLetter: 'C',
    explanation:
      'The blood and urine findings are consistent with the syndrome of inappropriate antidiuretic hormone secretion (SIADH): hypotonic hyponatraemia with inappropriately concentrated urine and elevated urine sodium in a clinically euvolaemic patient.\n\nSmall cell lung carcinoma has a strong association with SIADH, often due to ectopic production of vasopressin (ADH) by neuroendocrine tumour cells.\n\nSmall cell carcinoma is typically centrally located and is strongly associated with cigarette smoking.',
    reference: 'European Respiratory Society – Small cell lung cancer and neuroendocrine tumours (2024)',
    qaStatus: 'needs_review',
    qaNote: 'Source PDF placed carcinoid rationale under D and left E blank.',
  },
  {
    id: 19,
    specialty: 'Respiratory medicine',
    subtopic: 'Respiratory physiology',
    difficulty: 'Difficult',
    title: 'Interpreting pulmonary function tests',
    vignette:
      'A 63-year-old man with a 45-pack-year smoking history presents with progressive exertional breathlessness. He has a chronic cough and occasionally produces small amounts of sputum.\n\nPulmonary function testing demonstrates:\n• FEV₁: 48% predicted\n• FVC: 82% predicted\n• FEV₁/FVC ratio: 0.54\n• Total lung capacity: 126% predicted\n• Residual volume: 168% predicted\n• TLCO (DLCO): 38% predicted',
    leadIn: 'Which underlying pulmonary disorder best explains this pattern?',
    options: [
      {
        letter: 'A',
        text: 'Chronic asthma without emphysema',
        rationale:
          'Asthma causes variable airflow obstruction, but TLCO is usually normal or increased in the absence of another disorder.',
      },
      { letter: 'B', text: 'Pulmonary emphysema' },
      { letter: 'C', text: 'Idiopathic pulmonary fibrosis' },
      {
        letter: 'D',
        text: 'Isolated pulmonary hypertension',
        rationale:
          'Pulmonary hypertension may reduce TLCO but typically does not cause this degree of airflow obstruction and hyperinflation.',
      },
      {
        letter: 'E',
        text: 'Severe kyphoscoliosis',
        rationale:
          'Kyphoscoliosis generally produces extrapulmonary restriction, with reduced rather than increased total lung capacity.',
      },
    ],
    correctLetter: 'B',
    explanation:
      'The low FEV₁/FVC ratio indicates airflow obstruction, while elevated total lung capacity and residual volume indicate hyperinflation and air trapping.\n\nThe markedly reduced TLCO reflects impaired gas transfer, classically caused by destruction of alveolar walls and loss of alveolar-capillary surface area in emphysema.\n\nThis combination of obstruction, hyperinflation and reduced diffusing capacity is strongly suggestive of emphysema, particularly in a patient with a substantial smoking history.',
    reference: 'ERS/ATS Interpretive Strategies for Lung Function Tests (2022)',
    qaStatus: 'needs_review',
    qaNote: 'Source PDF shifted D/E rationales up to C/D and left E blank.',
  },
  {
    id: 20,
    specialty: 'Respiratory medicine',
    subtopic: 'Respiratory infections',
    difficulty: 'Moderate',
    title: 'Investigating suspected pulmonary tuberculosis',
    vignette:
      'A 42-year-old man presents with a six-week history of persistent cough, intermittent fever, night sweats and an 8 kg unintentional weight loss.\n\nHe recently moved to the UK from a country with a high prevalence of tuberculosis. He reports occasionally coughing up small amounts of blood.\n\nChest X-ray shows right upper-lobe cavitation with surrounding consolidation. He can produce sputum spontaneously. The clinical team suspects active pulmonary tuberculosis and arranges appropriate respiratory isolation.',
    leadIn: 'Which is the most appropriate initial microbiological investigation strategy?',
    options: [
      {
        letter: 'A',
        text: 'Interferon-gamma release assay alone',
        rationale:
          'IGRA supports detection of TB infection but cannot reliably distinguish latent from active tuberculosis and is not sufficient for diagnosing active pulmonary TB.',
      },
      {
        letter: 'B',
        text: 'Routine bacterial sputum culture only',
        rationale: 'Routine bacterial culture does not replace specifically requested testing for mycobacteria.',
      },
      {
        letter: 'C',
        text: 'CT-guided lung biopsy as the first investigation',
        rationale:
          'CT-guided biopsy is not usually the first microbiological investigation when a patient can produce suitable sputum samples.',
      },
      {
        letter: 'D',
        text: 'Bronchoscopy in preference to spontaneous sputum sampling',
        rationale:
          'Bronchoscopy may be required if sputum samples cannot be obtained or the diagnosis remains uncertain, but spontaneous sputum sampling is less invasive and appropriate initially.',
      },
      {
        letter: 'E',
        text: 'Obtain three sputum samples for mycobacterial microscopy and culture, with appropriate molecular testing',
      },
    ],
    correctLetter: 'E',
    explanation:
      'NICE NG33 recommends collecting three deep-cough sputum samples, preferably including an early morning sample, for mycobacterial microscopy and culture when pulmonary TB is suspected.\n\nMolecular nucleic acid amplification testing (NAAT) can provide rapid identification of Mycobacterium tuberculosis and may be used according to clinical indications and local pathways.\n\nMycobacterial culture remains important for microbiological confirmation and susceptibility testing. A negative smear does not reliably exclude pulmonary TB.',
    reference: 'NICE NG33 – Tuberculosis',
    qaStatus: 'verified',
  },
];
