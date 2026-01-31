import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
// @ts-ignore
import { VictoryBar, VictoryChart, VictoryAxis } from 'victory-native';

export default function BarStats() {
  const data = [
    { week: 'v1', followers: 120 },
    { week: 'v2', followers: 135 },
    { week: 'v3', followers: 150 },
    { week: 'v4', followers: 165 },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📈 Följarutveckling</Text>
      {/* @ts-ignore */}
      <VictoryChart domainPadding={30}>
        {/* @ts-ignore */}
        <VictoryAxis
          tickValues={['v1', 'v2', 'v3', 'v4']}
          label="Vecka"
          style={{ axisLabel: { padding: 30 }, tickLabels: { fontSize: 12 } }}
        />
        {/* @ts-ignore */}
        <VictoryAxis
          dependentAxis
          label="Följare"
          style={{ axisLabel: { padding: 40 }, tickLabels: { fontSize: 12 } }}
        />
        {/* @ts-ignore */}
        <VictoryBar
          data={data}
          x="week"
          y="followers"
          style={{ data: { fill: '#36cfc9', width: 20 } }}
          animate={{ duration: 800, easing: 'bounce' }}
        />
      </VictoryChart>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});