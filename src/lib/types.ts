export type UserRole = 'admin' | 'doctor' | 'patient' | 'caretaker';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  conditions: string[];
  riskScore: number;
  riskTrend: 'improving' | 'stable' | 'worsening';
  lastVisit: string;
  assignedDoctor: string;
  assignedCaretaker?: string;
  vitals: {
    bp: string;
    heartRate: number;
    glucose: number;
    spo2: number;
    weight: number;
  };
  medications: Medication[];
  appointments: Appointment[];
  adherence: {
    medication: number;
    exercise: number;
    diet: number;
  };
  labResults: LabResult[];
  streakDays: number;
  rewardPoints: number;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  time: string[];
  prescribed: string;
  taken?: boolean;
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  doctor: string;
  type: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'requested';
}

export interface LabResult {
  date: string;
  hba1c?: number;
  glucose?: number;
  cholesterol?: number;
  bp_systolic?: number;
  bp_diastolic?: number;
  creatinine?: number;
}

export interface Alert {
  id: string;
  patientId: string;
  patientName: string;
  type: 'critical' | 'warning' | 'info';
  category: 'vitals' | 'medication' | 'appointment' | 'risk';
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  points: number;
  completed: boolean;
  category: 'medication' | 'exercise' | 'diet' | 'vitals' | 'wellness';
  icon: string;
}

export interface Exercise {
  id: string;
  name: string;
  duration: number;
  targetConditions: string[];
  intensity: 'low' | 'moderate' | 'high';
  instructions: string[];
  icon: string;
}
