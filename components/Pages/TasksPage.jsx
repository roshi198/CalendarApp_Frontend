import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

export function TasksPage({ tasks, onPause, onResume }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Tasks</Text>
      <Text style={styles.subtitle}>Automations that are still in progress</Text>

      {tasks.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="sparkles-outline" size={34} color="#168447" />
          <Text style={styles.emptyTitle}>No active automations</Text>
          <Text style={styles.emptyText}>
            Ask the assistant to arrange something and it will appear here.
          </Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          {tasks.map((task) => {
            const paused = task.status === "paused";
            const complete = task.status === "completed";
            return (
              <View key={task.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.iconCircle}>
                    <Ionicons
                      name={complete ? "checkmark" : "sparkles-outline"}
                      size={19}
                      color="#168447"
                    />
                  </View>
                  <View style={styles.cardHeading}>
                    <Text style={styles.cardTitle} numberOfLines={2}>
                      {task.title}
                    </Text>
                    <Text style={styles.status}>
                      {complete ? "Completed" : paused ? "Paused" : task.status}
                    </Text>
                  </View>
                  {!complete && (
                    <Pressable
                      style={styles.pauseButton}
                      onPress={() => (paused ? onResume(task.id) : onPause(task.id))}
                    >
                      <Ionicons
                        name={paused ? "play" : "pause"}
                        size={18}
                        color="#4f555a"
                      />
                    </Pressable>
                  )}
                </View>
                <Text style={styles.step}>{task.step || "Preparing next step…"}</Text>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = {
  screen: { flex: 1, padding: 22, backgroundColor: "#f5f5f5" },
  title: { color: "#202124", fontSize: 32, fontWeight: "800" },
  subtitle: { color: "#777777", fontSize: 14, marginTop: 5 },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", paddingBottom: 80 },
  emptyTitle: { color: "#303438", fontSize: 18, fontWeight: "700", marginTop: 12 },
  emptyText: { maxWidth: 260, color: "#777777", textAlign: "center", marginTop: 6, lineHeight: 20 },
  list: { paddingTop: 22, paddingBottom: 120, gap: 12 },
  card: { borderRadius: 18, padding: 16, backgroundColor: "#ffffff", shadowColor: "#000000", shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  cardHeader: { flexDirection: "row", alignItems: "center" },
  iconCircle: { width: 38, height: 38, borderRadius: 19, backgroundColor: "#e0f1e7", alignItems: "center", justifyContent: "center" },
  cardHeading: { flex: 1, paddingHorizontal: 11 },
  cardTitle: { color: "#202124", fontSize: 15, fontWeight: "700" },
  status: { color: "#168447", fontSize: 12, marginTop: 4, textTransform: "capitalize" },
  pauseButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#f0f1f2", alignItems: "center", justifyContent: "center" },
  step: { color: "#656a6e", fontSize: 13, marginTop: 13, paddingLeft: 49 },
};
