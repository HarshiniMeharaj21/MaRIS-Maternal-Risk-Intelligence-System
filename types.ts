
export enum UserRole {
  MOTHER = 'MOTHER',
  HEALTH_WORKER = 'HEALTH_WORKER',
  HOSPITAL = 'HOSPITAL',
  ADMIN = 'ADMIN',
  NGO = 'NGO'
}

export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  weeksPregnant: number;
  riskScore: number;
  riskLevel: RiskLevel;
  lastCheckup: string;
  status: 'ACTIVE' | 'REFERRED' | 'POSTPARTUM' | 'COMPLETED';
  village: string;
}

export interface Referral {
  id: string;
  patientId: string;
  sourceFacility: string;
  targetFacility: string;
  timestamp: string;
  reason: string;
  status: 'PENDING' | 'CONFIRMED' | 'TRANSIT' | 'ADMITTED' | 'DISCHARGED';
}
