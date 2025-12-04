import React, { useContext, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { AppContext } from "../App";

export default function TeamComparisonScreen() {
  const { matches, isDark } = useContext(AppContext);

  const teams = useMemo(() => {
    const set = new Set();
    matches.forEach((m) => {
      set.add(m.home);
      set.add(m.away);
    });
    return Array.from(set);
  }, [matches]);

  const [teamA, setTeamA] = useState(teams[0] || null);
  const [teamB, setTeamB] = useState(teams[1] || null);

  const computeTeamStats = (teamName) => {
    if (!teamName) {
      return {
        played: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      };
    }

    let played = 0;
    let wins = 0;
    let draws = 0;
    let losses = 0;
    let goalsFor = 0;
    let goalsAgainst = 0;

    matches.forEach((m) => {
      const isHome = m.home === teamName;
      const isAway = m.away === teamName;
      if (!isHome && !isAway) return;

      played += 1;

      const gf = isHome ? m.homeGoals : m.awayGoals;
      const ga = isHome ? m.awayGoals : m.homeGoals;

      goalsFor += gf;
      goalsAgainst += ga;

      if (gf > ga) wins += 1;
      else if (gf < ga) losses += 1;
      else draws += 1;
    });

    return { played, wins, draws, losses, goalsFor, goalsAgainst };
  };

  const statsA = useMemo(() => computeTeamStats(teamA), [teamA, matches]);
  const statsB = useMemo(() => computeTeamStats(teamB), [teamB, matches]);

  const headToHead = useMemo(() => {
    if (!teamA || !teamB) return { played: 0, winsA: 0, winsB: 0, draws: 0 };

    let played = 0;
    let winsA = 0;
    let winsB = 0;
    let draws = 0;

    matches.forEach((m) => {
      const matchTeams = [m.home, m.away];
      if (
        matchTeams.includes(teamA) &&
        matchTeams.includes(teamB)
      ) {
        played += 1;
        if (m.homeGoals === m.awayGoals) {
          draws += 1;
        } else {
          const winner = m.homeGoals > m.awayGoals ? m.home : m.away;
          if (winner === teamA) winsA += 1;
          else if (winner === teamB) winsB += 1;
        }
      }
    });

    return { played, winsA, winsB, draws };
  }, [teamA, teamB, matches]);

  const cardBg = isDark ? "#020617" : "white";
  const cardBorder = isDark ? "#1f2937" : "#e5e7eb";
  const textMain = isDark ? "#e5e7eb" : "#111827";
  const textSub = isDark ? "#9ca3af" : "#4b5563";

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        isDark && { backgroundColor: "#020617" },
      ]}
    >
      <Text style={[styles.title, { color: textMain }]}>
        Team Comparison
      </Text>
      <Text style={[styles.subtitle, { color: textSub }]}>
        Tap teams below to compare performance based on your match data.
      </Text>

      {/* Team selection */}
      <View style={styles.selectorRow}>
        <View style={styles.selectorCol}>
          <Text style={[styles.selectorLabel, { color: textSub }]}>
            Team A
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {teams.map((t) => (
              <TouchableOpacity
                key={`A-${t}`}
                style={[
                  styles.chip,
                  {
                    borderColor: cardBorder,
                    backgroundColor:
                      teamA === t
                        ? "#4F46E5"
                        : isDark
                        ? "#020617"
                        : "white",
                  },
                ]}
                onPress={() => setTeamA(t)}
              >
                <Text
                  style={{
                    color: teamA === t ? "white" : textMain,
                    fontSize: 12,
                  }}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.selectorCol}>
          <Text style={[styles.selectorLabel, { color: textSub }]}>
            Team B
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {teams.map((t) => (
              <TouchableOpacity
                key={`B-${t}`}
                style={[
                  styles.chip,
                  {
                    borderColor: cardBorder,
                    backgroundColor:
                      teamB === t
                        ? "#F97316"
                        : isDark
                        ? "#020617"
                        : "white",
                  },
                ]}
                onPress={() => setTeamB(t)}
              >
                <Text
                  style={{
                    color: teamB === t ? "white" : textMain,
                    fontSize: 12,
                  }}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      {/* Team stats cards */}
      <View style={styles.compareRow}>
        <View
          style={[
            styles.card,
            { backgroundColor: cardBg, borderColor: cardBorder },
          ]}
        >
          <Text style={[styles.cardTitle, { color: textMain }]}>
            {teamA || "Team A"}
          </Text>
          <Text style={[styles.line, { color: textSub }]}>
            Played: <Text style={{ color: textMain }}>{statsA.played}</Text>
          </Text>
          <Text style={[styles.line, { color: textSub }]}>
            W / D / L:{" "}
            <Text style={{ color: textMain }}>
              {statsA.wins} / {statsA.draws} / {statsA.losses}
            </Text>
          </Text>
          <Text style={[styles.line, { color: textSub }]}>
            Goals For:{" "}
            <Text style={{ color: textMain }}>{statsA.goalsFor}</Text>
          </Text>
          <Text style={[styles.line, { color: textSub }]}>
            Goals Against:{" "}
            <Text style={{ color: textMain }}>{statsA.goalsAgainst}</Text>
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: cardBg, borderColor: cardBorder },
          ]}
        >
          <Text style={[styles.cardTitle, { color: textMain }]}>
            {teamB || "Team B"}
          </Text>
          <Text style={[styles.line, { color: textSub }]}>
            Played: <Text style={{ color: textMain }}>{statsB.played}</Text>
          </Text>
          <Text style={[styles.line, { color: textSub }]}>
            W / D / L:{" "}
            <Text style={{ color: textMain }}>
              {statsB.wins} / {statsB.draws} / {statsB.losses}
            </Text>
          </Text>
          <Text style={[styles.line, { color: textSub }]}>
            Goals For:{" "}
            <Text style={{ color: textMain }}>{statsB.goalsFor}</Text>
          </Text>
          <Text style={[styles.line, { color: textSub }]}>
            Goals Against:{" "}
            <Text style={{ color: textMain }}>{statsB.goalsAgainst}</Text>
          </Text>
        </View>
      </View>

      {/* Head to head */}
      <View
        style={[
          styles.card,
          { backgroundColor: cardBg, borderColor: cardBorder },
        ]}
      >
        <Text style={[styles.cardTitle, { color: textMain }]}>
          Head to Head
        </Text>
        <Text style={[styles.line, { color: textSub }]}>
          Matches Played:{" "}
          <Text style={{ color: textMain }}>{headToHead.played}</Text>
        </Text>
        <Text style={[styles.line, { color: textSub }]}>
          {teamA || "Team A"} Wins:{" "}
          <Text style={{ color: textMain }}>{headToHead.winsA}</Text>
        </Text>
        <Text style={[styles.line, { color: textSub }]}>
          Draws: <Text style={{ color: textMain }}>{headToHead.draws}</Text>
        </Text>
        <Text style={[styles.line, { color: textSub }]}>
          {teamB || "Team B"} Wins:{" "}
          <Text style={{ color: textMain }}>{headToHead.winsB}</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 4 },
  subtitle: { fontSize: 12, marginBottom: 12 },
  selectorRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  selectorCol: { flex: 1 },
  selectorLabel: { fontSize: 12, marginBottom: 4 },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 6,
  },
  compareRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
  },
  cardTitle: { fontSize: 14, fontWeight: "700", marginBottom: 4 },
  line: { fontSize: 12, marginTop: 2 },
});
