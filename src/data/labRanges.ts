export interface LabRange {
  test: string;
  range: string;
  category: 'Haematology' | 'Biochemistry' | 'Endocrinology' | 'ABG / Respiratory';
}

export const LAB_RANGES: LabRange[] = [
  { category: 'Haematology', test: 'Haemoglobin (Female)', range: '115–160 g/L' },
  { category: 'Haematology', test: 'Haemoglobin (Male)', range: '130–180 g/L' },
  { category: 'Haematology', test: 'MCV', range: '80–100 fL' },
  { category: 'Haematology', test: 'Platelets', range: '150–400 × 10⁹/L' },
  { category: 'Haematology', test: 'Eosinophils', range: '0.04–0.4 × 10⁹/L' },
  { category: 'Biochemistry', test: 'Sodium', range: '135–145 mmol/L' },
  { category: 'Biochemistry', test: 'Potassium', range: '3.5–5.0 mmol/L' },
  { category: 'Biochemistry', test: 'Bicarbonate', range: '22–29 mmol/L' },
  { category: 'Biochemistry', test: 'Adjusted Calcium', range: '2.20–2.60 mmol/L' },
  { category: 'Biochemistry', test: 'Phosphate', range: '0.8–1.5 mmol/L' },
  { category: 'Biochemistry', test: 'ALP', range: '30–130 U/L' },
  { category: 'Biochemistry', test: 'ALT', range: '0–45 U/L' },
  { category: 'Biochemistry', test: 'GGT', range: '0–55 U/L' },
  { category: 'Biochemistry', test: 'Bilirubin', range: '0–21 µmol/L' },
  { category: 'Biochemistry', test: 'Ferritin', range: '15–150 µg/L' },
  { category: 'Biochemistry', test: 'CRP', range: '0–5 mg/L' },
  { category: 'Endocrinology', test: 'TSH', range: '0.4–4.0 mU/L' },
  { category: 'Endocrinology', test: 'Free T4', range: '12–22 pmol/L' },
  { category: 'Endocrinology', test: 'Free T3', range: '3.1–6.8 pmol/L' },
  { category: 'Endocrinology', test: 'PTH', range: '1.6–6.9 pmol/L' },
  { category: 'ABG / Respiratory', test: 'pH', range: '7.35–7.45' },
  { category: 'ABG / Respiratory', test: 'PaCO₂', range: '4.7–6.0 kPa' },
  { category: 'ABG / Respiratory', test: 'PaO₂', range: '10.5–13.5 kPa' },
];
