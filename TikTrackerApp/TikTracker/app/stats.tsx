import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
// @ts-ignore
import { VictoryPie } from 'victory-native';

export default function StatsScreen() {
  const data = [
    { x: 'Följer dig', y: 45 },
    { x: 'Avföljt dig', y: 20 },
    { x: 'Du följer', y: 35 },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Följarstatistik</Text>
      {/* @ts-ignore */}
      <VictoryPie
        data={data}
        colorScale={['#36cfc9', '#ff7875', '#ffc53d']}
        innerRadius={60}
        labelRadius={({ innerRadius }: any) => innerRadius + 20}
        style={{
          labels: {
            fill: '#333',
            fontSize: 14,
            fontWeight: '500',
          },
        }}
        width={320}
        height={320}
      />
      <View style={styles.legend}>
        {data.map((item, index) => (
          <Text key={index} style={styles.legendText}>
            ● {item.x}: {item.y}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  legend: {
    marginTop: 20,
    alignItems: 'flex-start',
  },
  legendText: {
    fontSize: 16,
    color: '#444',
    marginBottom: 5,
  },
});