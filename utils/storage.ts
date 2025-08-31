import AsyncStorage from '@react-native-async-storage/async-storage';
import { BloodPressureReading } from '@/types';

const STORAGE_KEY = 'blood_pressure_readings';

export const saveReading = async (reading: BloodPressureReading): Promise<void> => {
  const readings = await getReadings();
  readings.push(reading);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(readings));
};

export const getReadings = async (): Promise<BloodPressureReading[]> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const deleteReading = async (id: string): Promise<void> => {
  const readings = await getReadings();
  const filtered = readings.filter(r => r.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};