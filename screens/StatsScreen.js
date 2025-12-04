import React, { useContext, useMemo } from "react";
import { Text, ScrollView, StyleSheet, Dimensions } from "react-native";
import { PieChart } from "react-native-chart-kit";
import { AppContext } from "../App";

const screenWidth = Dimensions.get("window").width;

export default function StatsScreen() {
  const { matches } = useContext(AppContext);

  const data = useMemo(() => {
    const map = {};

    matches.forEach((m) => {
      map[m.home] = (map[m.home] || 0) + m.homeGoals;
      map[m.away] = (map[m.away] || 0) + m.awayGoals;
    });

    const colors = ["#4F46E5", "#22C55E", "#F97316", "#A855F7", "#06B6D4"];

    return Object.entries(map).map(([team, goals], i) => ({
      name: team,
      population: goals,
      color: colors[i % colors.length],
      legendFontColor: "#111",
      legendFontSize: 13,
    }));
  }, [matches]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>Goals Per Team</Text>

      <PieChart
        data={data}
        width={screenWidth - 32}
        height={240}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        chartConfig={{
          color: () => "#000",
          labelColor: () => "#000",
        }}
        absolute
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: "700", marginBottom: 16 },
});
