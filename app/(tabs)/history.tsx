import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getReadings, deleteReading } from '@/utils/storage';
import { getPressureStatus, getStatusColor, getStatusEmoji } from '@/utils/pressure';
import { BloodPressureReading } from '@/types';

export default function History() {
  const [readings, setReadings] = useState<BloodPressureReading[]>([]);

  const loadReadings = async () => {
    const data = await getReadings();
    setReadings(data.sort((a, b) => new Date(b.date + ' ' + b.time).getTime() - new Date(a.date + ' ' + a.time).getTime()));
  };

  useFocusEffect(
    React.useCallback(() => {
      loadReadings();
    }, [])
  );

  const handleDelete = (id: string) => {
    Alert.alert(
      'Excluir',
      'Deseja excluir esta medição?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive',
          onPress: async () => {
            await deleteReading(id);
            loadReadings();
          }
        }
      ]
    );
  };

  const renderItem = ({ item }: { item: BloodPressureReading }) => {
    const status = getPressureStatus(item.systolic, item.diastolic);
    const statusColor = getStatusColor(status);
    const statusEmoji = getStatusEmoji(status);

    return (
      <TouchableOpacity 
        style={[styles.item, { borderLeftColor: statusColor }]}
        onLongPress={() => handleDelete(item.id)}
      >
        <View style={styles.itemHeader}>
          <Text style={styles.pressure}>
            {statusEmoji} {item.systolic}x{item.diastolic}
          </Text>
          <Text style={styles.date}>{item.date} {item.time}</Text>
        </View>
        <Text style={styles.heartRate}>{item.heartRate} bpm</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico</Text>
      {readings.length === 0 ? (
        <Text style={styles.empty}>Nenhuma medição registrada</Text>
      ) : (
        <FlatList
          data={readings}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    marginBottom: 20,
    marginTop: 50,
  },
  item: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  pressure: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 14,
    color: '#666',
  },
  heartRate: {
    fontSize: 14,
    color: '#888',
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 50,
  },
});