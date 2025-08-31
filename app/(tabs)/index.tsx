import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import { saveReading } from '@/utils/storage';
import { BloodPressureReading } from '@/types';

export default function NewReading() {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [heartRate, setHeartRate] = useState('');

  const handleSave = async () => {
    if (!systolic || !diastolic || !heartRate) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    const now = new Date();
    const reading: BloodPressureReading = {
      id: Date.now().toString(),
      systolic: parseInt(systolic),
      diastolic: parseInt(diastolic),
      heartRate: parseInt(heartRate),
      date: now.toISOString().split('T')[0],
      time: now.toTimeString().split(' ')[0].slice(0, 5)
    };

    try {
      await saveReading(reading);
      setSystolic('');
      setDiastolic('');
      setHeartRate('');
      Alert.alert('Sucesso', 'Medição salva!', [
        { text: 'OK', onPress: () => router.push('/history') }
      ]);
    } catch (error) {
      Alert.alert('Erro', 'Falha ao salvar');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nova Medição</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Pressão Sistólica</Text>
        <TextInput
          style={styles.input}
          value={systolic}
          onChangeText={setSystolic}
          keyboardType="numeric"
          placeholder="120"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Pressão Diastólica</Text>
        <TextInput
          style={styles.input}
          value={diastolic}
          onChangeText={setDiastolic}
          keyboardType="numeric"
          placeholder="80"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Batimentos (bpm)</Text>
        <TextInput
          style={styles.input}
          value={heartRate}
          onChangeText={setHeartRate}
          keyboardType="numeric"
          placeholder="72"
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Salvar Medição</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 50,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});