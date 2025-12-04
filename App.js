import React, { createContext, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import MatchesScreen from "./screens/MatchesScreen";
import StatsScreen from "./screens/StatsScreen";
import AddMatchScreen from "./screens/AddMatchScreen";
import TeamComparisonScreen from "./screens/TeamComparisonScreen";
import { CL_MATCHES } from "./data/champions_league_matches";

export const AppContext = createContext();

export default function App() {
  const [matches, setMatches] = useState(CL_MATCHES);
  const [screen, setScreen] = useState("matches"); // matches | add | stats | compare
  const [isDark, setIsDark] = useState(false);

  const addMatch = (match) => {
    setMatches((prev) => [{ id: Date.now().toString(), ...match }, ...prev]);
  };

  const deleteMatch = (id) => {
    setMatches((prev) => prev.filter((m) => m.id !== id));
  };

  const toggleTheme = () => setIsDark((prev) => !prev);

  const renderScreen = () => {
    if (screen === "add") return <AddMatchScreen onDone={() => setScreen("matches")} />;
    if (screen === "stats") return <StatsScreen />;
    if (screen === "compare") return <TeamComparisonScreen />;
    return <MatchesScreen onAddPress={() => setScreen("add")} />;
  };

  return (
    <AppContext.Provider
      value={{ matches, addMatch, deleteMatch, isDark, toggleTheme }}
    >
      <SafeAreaView
        style={[
          styles.container,
          isDark && { backgroundColor: "#020617" }, // dark background
        ]}
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            isDark && {
              backgroundColor: "#020617",
              borderBottomColor: "#1f2937",
            },
          ]}
        >
          <Text
            style={[
              styles.headerText,
              isDark && { color: "#e5e7eb" },
            ]}
          >
            Champions League Tracker
          </Text>

          <TouchableOpacity onPress={toggleTheme} style={styles.themeButton}>
            <Text style={[styles.themeButtonText, isDark && { color: "#e5e7eb" }]}>
              {isDark ? "☀️ Day" : "🌙 Night"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Main content */}
        <View style={{ flex: 1 }}>{renderScreen()}</View>

        {/* Bottom tab bar */}
        <View
          style={[
            styles.tabBar,
            isDark && { backgroundColor: "#020617", borderTopColor: "#1f2937" },
          ]}
        >
          <TouchableOpacity
            onPress={() => setScreen("matches")}
            style={styles.tabButton}
          >
            <Text
              style={[
                styles.tabText,
                screen === "matches" && styles.tabTextActive,
                isDark && {
                  color: screen === "matches" ? "#e5e7eb" : "#9ca3af",
                },
              ]}
            >
              Matches
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setScreen("compare")}
            style={styles.tabButton}
          >
            <Text
              style={[
                styles.tabText,
                screen === "compare" && styles.tabTextActive,
                isDark && {
                  color: screen === "compare" ? "#e5e7eb" : "#9ca3af",
                },
              ]}
            >
              Compare
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setScreen("stats")}
            style={styles.tabButton}
          >
            <Text
              style={[
                styles.tabText,
                screen === "stats" && styles.tabTextActive,
                isDark && {
                  color: screen === "stats" ? "#e5e7eb" : "#9ca3af",
                },
              ]}
            >
              Stats
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </AppContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EEF2FF" },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerText: { fontSize: 18, fontWeight: "700", color: "#111827" },
  themeButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "transparent",
  },
  themeButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
  },
  tabText: {
    fontWeight: "500",
    color: "#6b7280",
  },
  tabTextActive: {
    fontWeight: "700",
    color: "#4F46E5",
  },
});
