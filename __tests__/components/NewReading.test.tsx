import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';
import NewReading from '@/app/(tabs)/index';
import * as storage from '@/utils/storage';

jest.mock('@/utils/storage');
jest.spyOn(Alert, 'alert');

const mockStorage = storage as jest.Mocked<typeof storage>;

describe('NewReading', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render form fields', () => {
    const { getByPlaceholderText } = render(<NewReading />);
    
    expect(getByPlaceholderText('120')).toBeTruthy();
    expect(getByPlaceholderText('80')).toBeTruthy();
    expect(getByPlaceholderText('72')).toBeTruthy();
  });

  it('should show error for empty fields', async () => {
    const { getByText } = render(<NewReading />);
    
    fireEvent.press(getByText('Salvar Medição'));
    
    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Erro', 'Preencha todos os campos');
    });
  });

  it('should save reading with valid data', async () => {
    mockStorage.saveReading.mockResolvedValue();
    
    const { getByPlaceholderText, getByText } = render(<NewReading />);
    
    fireEvent.changeText(getByPlaceholderText('120'), '120');
    fireEvent.changeText(getByPlaceholderText('80'), '80');
    fireEvent.changeText(getByPlaceholderText('72'), '72');
    
    fireEvent.press(getByText('Salvar Medição'));
    
    await waitFor(() => {
      expect(mockStorage.saveReading).toHaveBeenCalledWith(
        expect.objectContaining({
          systolic: 120,
          diastolic: 80,
          heartRate: 72
        })
      );
    });
  });
});