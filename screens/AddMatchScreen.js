import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { AppContext } from "../App";

export default function AddMatchScreen({ onDone }) {
  const { addMatch } = useContext(AppContext);

  const [home, setHome] = useState("");
  const [away, setAway] = useState("");
  const [homeGoals, setHomeGoals] = useState("");
  const [awayGoals, setAwayGoals] = useState("");
  const [date, setDate] = useState("");
  const [stadium, setStadium] = useState("");
  const [motm, setMotm] = useState("");

  const save = () => {
    addMatch({
      home,
      away,
      homeGoals: parseInt(homeGoals) || 0,
      awayGoals: parseInt(awayGoals) || 0,
      date,
      stadium,
      motm,
    });
    onDone();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Home Team</Text>
      <TextInput style={styles.input} value={home} onChangeText={setHome} />

      <Text style={styles.label}>Away Team</Text>
      <TextInput style={styles.input} value={away} onChangeText={setAway} />

      <Text style={styles.label}>Home Goals</Text>
      <TextInput style={styles.input} value={homeGoals} onChangeText={setHomeGoals} keyboardType="numeric" />

      <Text style={styles.label}>Away Goals</Text>
      <TextInput style={styles.input} value={awayGoals} onChangeText={setAwayGoals} keyboardType="numeric" />

      <Text style={styles.label}>Date</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} />

      <Text style={styles.label}>Stadium</Text>
      <TextInput style={styles.input} value={stadium} onChangeText={setStadium} />

      <Text style={styles.label}>Man of the Match</Text>
      <TextInput style={styles.input} value={motm} onChangeText={setMotm} />

      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveText}>Save Match</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  label: { fontWeight: "600", marginTop: 12 },
  input: { backgroundColor: "white", padding: 10, borderRadius: 10, marginTop: 4 },
  saveBtn: { backgroundColor: "#22C55E", padding: 12, borderRadius: 12, marginTop: 20 },
  saveText: { color: "white", textAlign: "center", fontWeight: "700" },
});
