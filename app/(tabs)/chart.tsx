import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useFocusEffect } from '@react-navigation/native';
import { getReadings } from '@/utils/storage';
import { BloodPressureReading } from '@/types';

const screenWidth = Dimensions.get('window').width;

export default function Chart() {
  const [readings, setReadings] = useState<BloodPressureReading[]>([]);

  const loadReadings = async () => {
    const data = await getReadings();
    setReadings(data.sort((a, b) => new Date(a.date + ' ' + a.time).getTime() - new Date(b.date + ' ' + b.time).getTime()));
  };

  useFocusEffect(
    React.useCallback(() => {
      loadReadings();
    }, [])
  );

  if (readings.length < 2) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Gráfico de Evolução</Text>
        <Text style={styles.empty}>
          Registre pelo menos 2 medições para ver o gráfico
        </Text>
      </View>
    );
  }

  const last7Readings = readings.slice(-7);
  const labels = last7Readings.map(r => r.date.split('-')[2]);
  const systolicData = last7Readings.map(r => r.systolic);
  const diastolicData = last7Readings.map(r => r.diastolic);

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
    },
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Gráfico de Evolução</Text>
      
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Pressão Sistólica</Text>
        <LineChart
          data={{
            labels,
            datasets: [{ data: systolicData, color: () => '#ff4444' }],
          }}
          width={screenWidth - 40}
          height={220}
          chartConfig={{
            ...chartConfig,
            color: (opacity = 1) => `rgba(255, 68, 68, ${opacity})`,
          }}
          bezier
          style={styles.chart}
        />
      </View>

      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Pressão Diastólica</Text>
        <LineChart
          data={{
            labels,
            datasets: [{ data: diastolicData, color: () => '#4444ff' }],
          }}
          width={screenWidth - 40}
          height={220}
          chartConfig={{
            ...chartConfig,
            color: (opacity = 1) => `rgba(68, 68, 255, ${opacity})`,
          }}
          bezier
          style={styles.chart}
        />
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Últimas 7 medições</Text>
        <Text style={styles.summaryText}>
          Sistólica: {Math.round(systolicData.reduce((a, b) => a + b, 0) / systolicData.length)} (média)
        </Text>
        <Text style={styles.summaryText}>
          Diastólica: {Math.round(diastolicData.reduce((a, b) => a + b, 0) / diastolicData.length)} (média)
        </Text>
      </View>
    </ScrollView>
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
  chartContainer: {
    marginBottom: 30,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  summary: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 14,
    marginBottom: 4,
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 50,
  },
});