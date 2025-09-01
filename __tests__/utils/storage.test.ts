import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveReading, getReadings, deleteReading } from '@/utils/storage';
import { BloodPressureReading } from '@/types';

const mockReading: BloodPressureReading = {
  id: '1',
  systolic: 120,
  diastolic: 80,
  heartRate: 72,
  date: '2024-01-01',
  time: '08:00'
};

const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

describe('storage utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAsyncStorage.getItem.mockResolvedValue(null);
  });

  describe('saveReading', () => {
    it('should save reading to storage', async () => {
      await saveReading(mockReading);
      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        'blood_pressure_readings',
        JSON.stringify([mockReading])
      );
    });

    it('should append to existing readings', async () => {
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify([mockReading]));
      const secondReading = { ...mockReading, id: '2', systolic: 130 };
      await saveReading(secondReading);
      
      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        'blood_pressure_readings',
        JSON.stringify([mockReading, secondReading])
      );
    });
  });

  describe('getReadings', () => {
    it('should return empty array when no data', async () => {
      const readings = await getReadings();
      expect(readings).toEqual([]);
    });

    it('should return stored readings', async () => {
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify([mockReading]));
      const readings = await getReadings();
      expect(readings).toEqual([mockReading]);
    });
  });

  describe('deleteReading', () => {
    it('should remove reading by id', async () => {
      mockAsyncStorage.getItem.mockResolvedValue(JSON.stringify([mockReading]));
      await deleteReading('1');
      
      expect(mockAsyncStorage.setItem).toHaveBeenCalledWith(
        'blood_pressure_readings',
        JSON.stringify([])
      );
    });
  });
});