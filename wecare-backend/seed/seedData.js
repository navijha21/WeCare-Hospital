// This is the SAME data your frontend currently hardcodes in <script>.
// Once seeded into MongoDB, your frontend will fetch it from the API instead.

const servicesData = [
  { id: 'opd', name: 'OPD Specialist Consultation', desc: 'Outpatient consultations with experienced senior doctors and surgeons across all departments.', price: '₹800 Fee', icon: '🩺' },
  { id: 'ct_mri', name: 'Advanced Imaging & MRI', desc: '1.5 Tesla MRI, 128-Slice CT Scans, Digital X-Ray, and 4D Ultrasound diagnostic imaging.', price: 'Cashless / Standard Rates', icon: '🩻' },
  { id: 'health_check', name: 'Executive Health Checkup', desc: 'Comprehensive 60+ test screening including Lipid, Renal, Liver, Cardiac Stress Test & HbA1c.', price: '₹2,499 Package', icon: '📋' },
  { id: 'lab_test', name: '24x7 Pathology & Blood Bank', desc: 'NABL accredited automated laboratory processing complete blood panels, biopsies, and blood components.', price: 'Home Sample Collection', icon: '🧪' },
  { id: 'dialysis', name: 'Hemodialysis Unit', desc: 'Ultra-pure water dialysis machines with dedicated isolation suites for hepatitis/HIV patients.', price: 'PM-JAY Covered', icon: '🩸' },
  { id: 'ipd_admission', name: '24x7 ICU & Emergency IPD', desc: 'Comprehensive inpatient admission, cardiac care units (CCU), pediatric ICU, and recovery suites.', price: 'Cashless TPA Available', icon: '🏥' },
];

const hospitalData = [
  {
    id: 'emergency', name: 'Emergency (ER / Casualty)', icon: '🚨', isEmergency: true,
    desc: '24x7 Emergency Room, Trauma Care, ACLS Ambulances, and immediate critical care triage.',
    doctors: [
      { name: 'Dr. Alok Verma', title: 'Head of Emergency & Trauma Care', qual: 'MD (Emergency Med), MEM', exp: '14+ Yrs Exp' },
      { name: 'Dr. Suman Roy', title: 'Senior Casualty Medical Officer', qual: 'MBBS, Dip. Critical Care', exp: '8+ Yrs Exp' },
    ],
  },
  {
    id: 'cardiology', name: 'Cardiology', icon: '❤️',
    desc: 'Interventional cardiology, heart surgeries, pacemakers, and angioplasty care.',
    doctors: [
      { name: 'Dr. Rajesh K. Sharma', title: 'Senior Consultant Cardiologist', qual: 'MD, DM (Cardiology) - AIIMS', exp: '18+ Yrs Exp' },
      { name: 'Dr. Priya Sundaram', title: 'Interventional Cardiologist', qual: 'MBBS, DNB (Cardiology)', exp: '12+ Yrs Exp' },
    ],
  },
  {
    id: 'pediatrics', name: 'Pediatrics & Child Care', icon: '👶',
    desc: 'Pediatric care, NICU/PICU units, child immunization, and developmental assessment.',
    doctors: [
      { name: 'Dr. Neha Agarwal', title: 'Senior Pediatrician & Neonatologist', qual: 'MD (Pediatrics), Fellowship NICU', exp: '15+ Yrs Exp' },
      { name: 'Dr. Sunita Deshmukh', title: 'Pediatric Intensive Specialist', qual: 'DCH, DNB (Pediatrics)', exp: '10+ Yrs Exp' },
    ],
  },
  {
    id: 'orthopedics', name: 'Orthopedics & Joint Robotics', icon: '🦴',
    desc: 'Robotic joint replacement, trauma management, fracture fixation, and arthroscopy.',
    doctors: [
      { name: 'Dr. Vikramaditya Rathore', title: 'Joint Replacement Specialist', qual: 'MS (Ortho), FRCS (Glasgow)', exp: '16+ Yrs Exp' },
      { name: 'Dr. Ananya Gupta', title: 'Pediatric Orthopedic Surgeon', qual: 'MS (Ortho), Fellowship (UK)', exp: '9+ Yrs Exp' },
    ],
  },
  {
    id: 'neurology', name: 'Neurology & Spine Care', icon: '🧠',
    desc: 'Stroke care, brain tumor surgeries, epilepsy clinic, and complex spine interventions.',
    doctors: [
      { name: 'Dr. Arvind Mukherji', title: 'Chief Neurosurgeon', qual: 'MCh (Neurosurgery) - NIMHANS', exp: '20+ Yrs Exp' },
      { name: 'Dr. Meera Nair', title: 'Consultant Neurologist', qual: 'MD, DM (Neurology)', exp: '10+ Yrs Exp' },
    ],
  },
  {
    id: 'nephrology', name: 'Nephrology & Urology', icon: '🩺',
    desc: 'Dialysis center, kidney stone laser procedures, prostate surgery, and renal health.',
    doctors: [
      { name: 'Dr. Rohit Saxena', title: 'Senior Nephrologist', qual: 'MD, DM (Nephrology)', exp: '17+ Yrs Exp' },
      { name: 'Dr. Varun Joshi', title: 'Consultant Urologist', qual: 'MS, MCh (Urology)', exp: '11+ Yrs Exp' },
    ],
  },
  {
    id: 'gastroenterology', name: 'Gastroenterology', icon: '🫁',
    desc: 'Endoscopy, colonoscopy, liver disease management, and digestive surgical care.',
    doctors: [
      { name: 'Dr. Sanjay Malhotra', title: 'Chief Gastroenterologist', qual: 'MD, DM (Gastroenterology)', exp: '19+ Yrs Exp' },
      { name: 'Dr. Ritu Choudhary', title: 'GI Endoscopist & Hepatologist', qual: 'DNB (Gastroenterology)', exp: '8+ Yrs Exp' },
    ],
  },
  {
    id: 'oncology', name: 'Oncology & Surgical Care', icon: '🎗️',
    desc: 'Radiation therapy, medical chemotherapy suites, and tumor surgical resections.',
    doctors: [
      { name: 'Dr. Suresh Reddy', title: 'Medical Oncologist', qual: 'MD, DM (Oncology) - Tata Memorial', exp: '15+ Yrs Exp' },
      { name: 'Dr. Kavita Verma', title: 'Surgical Oncologist', qual: 'MS, MCh (Surgical Oncology)', exp: '11+ Yrs Exp' },
    ],
  },
];

module.exports = { servicesData, hospitalData };
