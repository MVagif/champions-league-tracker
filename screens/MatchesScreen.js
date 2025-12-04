import React, { useContext } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { AppContext } from "../App";

export default function MatchesScreen({ onAddPress }) {
  const { matches, deleteMatch } = useContext(AppContext);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.match}>
        {item.home} {item.homeGoals} - {item.awayGoals} {item.away}
      </Text>

      <Text style={styles.meta}>Date: {item.date}</Text>
      <Text style={styles.meta}>Stadium: {item.stadium}</Text>
      <Text style={styles.meta}>MOTM: {item.motm}</Text>

      <TouchableOpacity onPress={() => deleteMatch(item.id)}>
        <Text style={styles.delete}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity style={styles.addBtn} onPress={onAddPress}>
        <Text style={styles.addText}>+ Add Match</Text>
      </TouchableOpacity>

      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "white", padding: 12, marginBottom: 12, borderRadius: 12 },
  match: { fontSize: 18, fontWeight: "700" },
  meta: { color: "gray", marginTop: 2 },
  delete: { color: "red", marginTop: 6 },
  addBtn: { margin: 16, padding: 12, backgroundColor: "#4F46E5", borderRadius: 12 },
  addText: { color: "white", fontWeight: "700", textAlign: "center" },
});
