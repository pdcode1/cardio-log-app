import { PressureStatus } from '@/types';

export const getPressureStatus = (systolic: number, diastolic: number): PressureStatus => {
  if (systolic >= 140 || diastolic >= 90) return 'high';
  if (systolic < 90 || diastolic < 60) return 'low';
  return 'normal';
};

export const getStatusColor = (status: PressureStatus): string => {
  switch (status) {
    case 'high': return '#ff4444';
    case 'low': return '#4444ff';
    default: return '#44ff44';
  }
};

export const getStatusEmoji = (status: PressureStatus): string => {
  switch (status) {
    case 'high': return '⚠️';
    case 'low': return '🔻';
    default: return '✅';
  }
};