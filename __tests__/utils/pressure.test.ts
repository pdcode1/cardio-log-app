import { getPressureStatus, getStatusColor, getStatusEmoji } from '@/utils/pressure';

describe('pressure utils', () => {
  describe('getPressureStatus', () => {
    it('should return high for high systolic', () => {
      expect(getPressureStatus(140, 80)).toBe('high');
      expect(getPressureStatus(150, 85)).toBe('high');
    });

    it('should return high for high diastolic', () => {
      expect(getPressureStatus(120, 90)).toBe('high');
      expect(getPressureStatus(130, 95)).toBe('high');
    });

    it('should return low for low systolic', () => {
      expect(getPressureStatus(85, 70)).toBe('low');
    });

    it('should return low for low diastolic', () => {
      expect(getPressureStatus(100, 55)).toBe('low');
    });

    it('should return normal for normal values', () => {
      expect(getPressureStatus(120, 80)).toBe('normal');
      expect(getPressureStatus(110, 70)).toBe('normal');
    });
  });

  describe('getStatusColor', () => {
    it('should return correct colors', () => {
      expect(getStatusColor('high')).toBe('#ff4444');
      expect(getStatusColor('low')).toBe('#4444ff');
      expect(getStatusColor('normal')).toBe('#44ff44');
    });
  });

  describe('getStatusEmoji', () => {
    it('should return correct emojis', () => {
      expect(getStatusEmoji('high')).toBe('⚠️');
      expect(getStatusEmoji('low')).toBe('🔻');
      expect(getStatusEmoji('normal')).toBe('✅');
    });
  });
});