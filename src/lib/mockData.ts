import { Patient, Alert, DailyMission, Exercise, User } from './types';

export const MOCK_USERS: User[] = [
  { id: 'u1', email: 'admin@caresphere.io', name: 'Dr. Sarah Chen', role: 'admin' },
  { id: 'u2', email: 'doctor@caresphere.io', name: 'Dr. James Wilson', role: 'doctor' },
  { id: 'u3', email: 'patient@caresphere.io', name: 'Maria Rodriguez', role: 'patient' },
  { id: 'u4', email: 'caretaker@caresphere.io', name: 'Emily Parker', role: 'caretaker' },
];

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'p1', name: 'Maria Rodriguez', age: 58, gender: 'F',
    conditions: ['Type 2 Diabetes', 'Hypertension', 'Obesity'],
    riskScore: 72, riskTrend: 'worsening', lastVisit: '2026-02-20',
    assignedDoctor: 'Dr. James Wilson', assignedCaretaker: 'Emily Parker',
    vitals: { bp: '148/92', heartRate: 88, glucose: 198, spo2: 96, weight: 82 },
    medications: [
      { id: 'm1', name: 'Metformin', dosage: '1000mg', frequency: 'Twice daily', time: ['08:00', '20:00'], prescribed: '2025-06-01', taken: true },
      { id: 'm2', name: 'Lisinopril', dosage: '20mg', frequency: 'Once daily', time: ['08:00'], prescribed: '2025-06-01', taken: false },
      { id: 'm3', name: 'Atorvastatin', dosage: '40mg', frequency: 'Once daily', time: ['21:00'], prescribed: '2025-08-15' },
    ],
    appointments: [
      { id: 'a1', date: '2026-02-28', time: '10:00', doctor: 'Dr. James Wilson', type: 'Follow-up', status: 'scheduled' },
      { id: 'a2', date: '2026-03-15', time: '14:30', doctor: 'Dr. James Wilson', type: 'Lab Review', status: 'scheduled' },
    ],
    adherence: { medication: 68, exercise: 42, diet: 55 },
    labResults: [
      { date: '2026-01-15', hba1c: 8.2, glucose: 185, cholesterol: 220, bp_systolic: 145, bp_diastolic: 90, creatinine: 1.1 },
      { date: '2025-10-10', hba1c: 7.8, glucose: 172, cholesterol: 215, bp_systolic: 140, bp_diastolic: 88, creatinine: 1.0 },
      { date: '2025-07-05', hba1c: 7.4, glucose: 160, cholesterol: 208, bp_systolic: 138, bp_diastolic: 85, creatinine: 0.9 },
      { date: '2025-04-01', hba1c: 7.1, glucose: 150, cholesterol: 200, bp_systolic: 135, bp_diastolic: 82, creatinine: 0.9 },
    ],
    streakDays: 3, rewardPoints: 420,
  },
  {
    id: 'p2', name: 'Robert Kim', age: 65, gender: 'M',
    conditions: ['Heart Failure', 'Atrial Fibrillation'],
    riskScore: 84, riskTrend: 'worsening', lastVisit: '2026-02-22',
    assignedDoctor: 'Dr. James Wilson', assignedCaretaker: 'Emily Parker',
    vitals: { bp: '155/98', heartRate: 102, glucose: 145, spo2: 93, weight: 90 },
    medications: [
      { id: 'm4', name: 'Carvedilol', dosage: '25mg', frequency: 'Twice daily', time: ['07:00', '19:00'], prescribed: '2025-03-01' },
      { id: 'm5', name: 'Furosemide', dosage: '40mg', frequency: 'Once daily', time: ['07:00'], prescribed: '2025-03-01' },
      { id: 'm6', name: 'Warfarin', dosage: '5mg', frequency: 'Once daily', time: ['18:00'], prescribed: '2025-03-01' },
    ],
    appointments: [
      { id: 'a3', date: '2026-03-01', time: '09:00', doctor: 'Dr. James Wilson', type: 'Cardiology Review', status: 'scheduled' },
    ],
    adherence: { medication: 75, exercise: 30, diet: 50 },
    labResults: [
      { date: '2026-02-01', hba1c: 6.5, glucose: 140, cholesterol: 245, bp_systolic: 152, bp_diastolic: 95, creatinine: 1.4 },
      { date: '2025-11-01', hba1c: 6.3, glucose: 135, cholesterol: 238, bp_systolic: 148, bp_diastolic: 92, creatinine: 1.3 },
    ],
    streakDays: 1, rewardPoints: 180,
  },
  {
    id: 'p3', name: 'Aisha Patel', age: 45, gender: 'F',
    conditions: ['Type 1 Diabetes', 'Chronic Kidney Disease'],
    riskScore: 61, riskTrend: 'stable', lastVisit: '2026-02-18',
    assignedDoctor: 'Dr. James Wilson',
    vitals: { bp: '130/82', heartRate: 76, glucose: 165, spo2: 97, weight: 62 },
    medications: [
      { id: 'm7', name: 'Insulin Glargine', dosage: '22 units', frequency: 'Once daily', time: ['22:00'], prescribed: '2025-01-01' },
      { id: 'm8', name: 'Insulin Lispro', dosage: '8 units', frequency: 'Three times daily', time: ['07:30', '12:30', '18:30'], prescribed: '2025-01-01' },
    ],
    appointments: [
      { id: 'a4', date: '2026-03-05', time: '11:00', doctor: 'Dr. James Wilson', type: 'Nephrology Consult', status: 'scheduled' },
    ],
    adherence: { medication: 88, exercise: 65, diet: 72 },
    labResults: [
      { date: '2026-01-20', hba1c: 7.6, glucose: 162, cholesterol: 195, bp_systolic: 128, bp_diastolic: 80, creatinine: 1.8 },
      { date: '2025-10-20', hba1c: 7.5, glucose: 158, cholesterol: 192, bp_systolic: 130, bp_diastolic: 82, creatinine: 1.7 },
    ],
    streakDays: 12, rewardPoints: 890,
  },
  {
    id: 'p4', name: 'Thomas Wright', age: 72, gender: 'M',
    conditions: ['COPD', 'Hypertension', 'Type 2 Diabetes'],
    riskScore: 78, riskTrend: 'worsening', lastVisit: '2026-02-25',
    assignedDoctor: 'Dr. James Wilson',
    vitals: { bp: '142/88', heartRate: 92, glucose: 175, spo2: 91, weight: 78 },
    medications: [
      { id: 'm9', name: 'Tiotropium', dosage: '18mcg', frequency: 'Once daily', time: ['08:00'], prescribed: '2025-05-01' },
      { id: 'm10', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', time: ['08:00', '20:00'], prescribed: '2025-07-01' },
    ],
    appointments: [],
    adherence: { medication: 60, exercise: 25, diet: 45 },
    labResults: [
      { date: '2026-02-10', hba1c: 8.0, glucose: 178, cholesterol: 230, bp_systolic: 140, bp_diastolic: 86, creatinine: 1.2 },
    ],
    streakDays: 0, rewardPoints: 95,
  },
  {
    id: 'p5', name: 'Linda Chen', age: 52, gender: 'F',
    conditions: ['Rheumatoid Arthritis', 'Hypertension'],
    riskScore: 35, riskTrend: 'improving', lastVisit: '2026-02-15',
    assignedDoctor: 'Dr. James Wilson',
    vitals: { bp: '128/80', heartRate: 72, glucose: 105, spo2: 98, weight: 65 },
    medications: [
      { id: 'm11', name: 'Methotrexate', dosage: '15mg', frequency: 'Weekly', time: ['08:00'], prescribed: '2025-02-01' },
      { id: 'm12', name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', time: ['08:00'], prescribed: '2025-09-01' },
    ],
    appointments: [
      { id: 'a5', date: '2026-03-10', time: '15:00', doctor: 'Dr. James Wilson', type: 'Rheumatology Follow-up', status: 'scheduled' },
    ],
    adherence: { medication: 92, exercise: 78, diet: 80 },
    labResults: [
      { date: '2026-01-28', hba1c: 5.8, glucose: 102, cholesterol: 185, bp_systolic: 126, bp_diastolic: 78, creatinine: 0.8 },
    ],
    streakDays: 21, rewardPoints: 1540,
  },
  {
    id: 'p6', name: 'James O\'Brien', age: 68, gender: 'M',
    conditions: ['Type 2 Diabetes', 'Peripheral Neuropathy'],
    riskScore: 55, riskTrend: 'stable', lastVisit: '2026-02-12',
    assignedDoctor: 'Dr. James Wilson', assignedCaretaker: 'Emily Parker',
    vitals: { bp: '135/84', heartRate: 78, glucose: 155, spo2: 97, weight: 88 },
    medications: [
      { id: 'm13', name: 'Glipizide', dosage: '10mg', frequency: 'Twice daily', time: ['07:00', '17:00'], prescribed: '2025-04-01' },
      { id: 'm14', name: 'Gabapentin', dosage: '300mg', frequency: 'Three times daily', time: ['08:00', '14:00', '20:00'], prescribed: '2025-04-01' },
    ],
    appointments: [
      { id: 'a6', date: '2026-03-08', time: '10:30', doctor: 'Dr. James Wilson', type: 'Diabetology Check', status: 'scheduled' },
    ],
    adherence: { medication: 82, exercise: 55, diet: 60 },
    labResults: [
      { date: '2026-02-05', hba1c: 7.2, glucose: 152, cholesterol: 210, bp_systolic: 133, bp_diastolic: 82, creatinine: 1.0 },
    ],
    streakDays: 7, rewardPoints: 650,
  },
  {
    id: 'p7', name: 'Priya Sharma', age: 40, gender: 'F',
    conditions: ['Gestational Diabetes History', 'Pre-diabetes'],
    riskScore: 28, riskTrend: 'improving', lastVisit: '2026-02-10',
    assignedDoctor: 'Dr. James Wilson',
    vitals: { bp: '118/76', heartRate: 70, glucose: 118, spo2: 99, weight: 58 },
    medications: [
      { id: 'm15', name: 'Metformin', dosage: '500mg', frequency: 'Once daily', time: ['08:00'], prescribed: '2025-11-01' },
    ],
    appointments: [
      { id: 'a7', date: '2026-03-20', time: '09:30', doctor: 'Dr. James Wilson', type: 'Wellness Check', status: 'scheduled' },
    ],
    adherence: { medication: 95, exercise: 85, diet: 88 },
    labResults: [
      { date: '2026-01-10', hba1c: 6.0, glucose: 115, cholesterol: 175, bp_systolic: 116, bp_diastolic: 74, creatinine: 0.7 },
    ],
    streakDays: 30, rewardPoints: 2100,
  },
  {
    id: 'p8', name: 'William Foster', age: 75, gender: 'M',
    conditions: ['Congestive Heart Failure', 'Diabetes', 'CKD Stage 3'],
    riskScore: 91, riskTrend: 'worsening', lastVisit: '2026-02-26',
    assignedDoctor: 'Dr. James Wilson', assignedCaretaker: 'Emily Parker',
    vitals: { bp: '162/100', heartRate: 110, glucose: 220, spo2: 90, weight: 95 },
    medications: [
      { id: 'm16', name: 'Enalapril', dosage: '10mg', frequency: 'Twice daily', time: ['08:00', '20:00'], prescribed: '2025-01-01' },
      { id: 'm17', name: 'Insulin Glargine', dosage: '30 units', frequency: 'Once daily', time: ['22:00'], prescribed: '2025-01-01' },
      { id: 'm18', name: 'Spironolactone', dosage: '25mg', frequency: 'Once daily', time: ['08:00'], prescribed: '2025-01-01' },
    ],
    appointments: [
      { id: 'a8', date: '2026-02-28', time: '08:00', doctor: 'Dr. James Wilson', type: 'Urgent Review', status: 'scheduled' },
    ],
    adherence: { medication: 52, exercise: 15, diet: 35 },
    labResults: [
      { date: '2026-02-20', hba1c: 9.1, glucose: 218, cholesterol: 260, bp_systolic: 160, bp_diastolic: 98, creatinine: 2.2 },
      { date: '2025-12-01', hba1c: 8.8, glucose: 205, cholesterol: 252, bp_systolic: 155, bp_diastolic: 95, creatinine: 2.0 },
    ],
    streakDays: 0, rewardPoints: 45,
  },
];

export const MOCK_ALERTS: Alert[] = [
  { id: 'al1', patientId: 'p8', patientName: 'William Foster', type: 'critical', category: 'vitals', message: 'SpO2 dropped to 90% — below critical threshold', timestamp: '2026-02-27T06:30:00', acknowledged: false },
  { id: 'al2', patientId: 'p2', patientName: 'Robert Kim', type: 'critical', category: 'vitals', message: 'Heart rate elevated to 102 BPM with irregular rhythm', timestamp: '2026-02-27T05:15:00', acknowledged: false },
  { id: 'al3', patientId: 'p1', patientName: 'Maria Rodriguez', type: 'warning', category: 'medication', message: 'Missed Lisinopril dose — 2nd consecutive miss', timestamp: '2026-02-27T09:00:00', acknowledged: false },
  { id: 'al4', patientId: 'p4', patientName: 'Thomas Wright', type: 'warning', category: 'risk', message: 'Risk score increased from 72 to 78 in 7 days', timestamp: '2026-02-26T18:00:00', acknowledged: true },
  { id: 'al5', patientId: 'p8', patientName: 'William Foster', type: 'critical', category: 'medication', message: 'Missed 3 consecutive insulin doses', timestamp: '2026-02-26T22:30:00', acknowledged: false },
  { id: 'al6', patientId: 'p1', patientName: 'Maria Rodriguez', type: 'info', category: 'appointment', message: 'Upcoming appointment tomorrow at 10:00 AM', timestamp: '2026-02-27T08:00:00', acknowledged: false },
];

export const MOCK_MISSIONS: DailyMission[] = [
  { id: 'dm1', title: 'Morning Vitals Check', description: 'Log your blood pressure and glucose readings', points: 20, completed: true, category: 'vitals', icon: 'Heart' },
  { id: 'dm2', title: 'Take Morning Medications', description: 'Complete your morning medication schedule', points: 25, completed: true, category: 'medication', icon: 'Pill' },
  { id: 'dm3', title: '15-Min Walk', description: 'Take a gentle 15-minute walk after lunch', points: 30, completed: false, category: 'exercise', icon: 'Footprints' },
  { id: 'dm4', title: 'Healthy Lunch', description: 'Log a balanced meal with vegetables and lean protein', points: 15, completed: false, category: 'diet', icon: 'Apple' },
  { id: 'dm5', title: 'Evening Stretch', description: 'Complete 10 minutes of light stretching', points: 20, completed: false, category: 'exercise', icon: 'Activity' },
  { id: 'dm6', title: 'Hydration Goal', description: 'Drink at least 8 glasses of water today', points: 10, completed: false, category: 'wellness', icon: 'Droplets' },
];

export const MOCK_EXERCISES: Exercise[] = [
  { id: 'e1', name: 'Gentle Walking', duration: 15, targetConditions: ['Diabetes', 'Hypertension', 'Heart Failure'], intensity: 'low', instructions: ['Start with a slow pace for 2 minutes', 'Gradually increase to a comfortable speed', 'Maintain steady breathing throughout', 'Cool down with slow walking for 2 minutes'], icon: 'Footprints' },
  { id: 'e2', name: 'Chair Yoga', duration: 10, targetConditions: ['Arthritis', 'Diabetes', 'COPD'], intensity: 'low', instructions: ['Sit comfortably in a sturdy chair', 'Gentle neck rolls — 5 each direction', 'Seated forward bend — hold 15 seconds', 'Seated twist — hold 10 seconds each side', 'Deep breathing — 5 cycles'], icon: 'PersonStanding' },
  { id: 'e3', name: 'Resistance Band Arms', duration: 12, targetConditions: ['Diabetes', 'Obesity'], intensity: 'moderate', instructions: ['Bicep curls — 12 reps × 2 sets', 'Lateral raises — 10 reps × 2 sets', 'Tricep extensions — 10 reps × 2 sets', 'Rest 30 seconds between sets'], icon: 'Dumbbell' },
  { id: 'e4', name: 'Deep Breathing', duration: 5, targetConditions: ['COPD', 'Heart Failure', 'Hypertension'], intensity: 'low', instructions: ['Sit or lie comfortably', 'Inhale through nose for 4 counts', 'Hold for 4 counts', 'Exhale through pursed lips for 6 counts', 'Repeat 10 times'], icon: 'Wind' },
];

export const DISEASE_DISTRIBUTION = [
  { name: 'Type 2 Diabetes', count: 5, color: 'hsl(205, 80%, 36%)' },
  { name: 'Hypertension', count: 4, color: 'hsl(174, 62%, 40%)' },
  { name: 'Heart Failure', count: 2, color: 'hsl(0, 72%, 51%)' },
  { name: 'CKD', count: 2, color: 'hsl(38, 92%, 50%)' },
  { name: 'COPD', count: 1, color: 'hsl(152, 60%, 40%)' },
  { name: 'Arthritis', count: 1, color: 'hsl(270, 50%, 50%)' },
];

export const RISK_TREND_DATA = [
  { month: 'Sep', avgRisk: 52, highRisk: 2 },
  { month: 'Oct', avgRisk: 55, highRisk: 2 },
  { month: 'Nov', avgRisk: 57, highRisk: 3 },
  { month: 'Dec', avgRisk: 60, highRisk: 3 },
  { month: 'Jan', avgRisk: 62, highRisk: 4 },
  { month: 'Feb', avgRisk: 63, highRisk: 4 },
];
