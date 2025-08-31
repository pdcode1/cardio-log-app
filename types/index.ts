export interface BloodPressureReading {
  id: string;
  systolic: number;
  diastolic: number;
  heartRate: number;
  date: string;
  time: string;
}

export type PressureStatus = 'normal' | 'high' | 'low';