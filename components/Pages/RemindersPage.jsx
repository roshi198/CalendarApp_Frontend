import React, { useMemo } from "react";
import { ScrollView, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

function eventDate(event) {
  const match = String(event.start || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  return match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date(event.start);
}

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function RemindersPage({ events }) {
  const upcoming = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const horizon = new Date(today);
    horizon.setDate(horizon.getDate() + 14);

    return events
      .map((event) => ({ event, date: eventDate(event) }))
      .filter(({ date }) => date >= today && date <= horizon)
      .sort((a, b) => a.date - b.date);
  }, [events]);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Reminders</Text>
      <Text style={styles.subtitle}>Upcoming events from your calendar</Text>

      {upcoming.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="notifications-outline" size={34} color="#168447" />
          <Text style={styles.emptyTitle}>You’re all caught up</Text>
          <Text style={styles.emptyText}>Upcoming calendar events will appear here.</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          {upcoming.map(({ event, date }) => (
            <View key={event.id} style={styles.card}>
              <View style={styles.datePill}>
                <Text style={styles.dateDay}>{date.getDate()}</Text>
                <Text style={styles.dateMonth}>
                  {date.toLocaleDateString(undefined, { month: "short" }).toUpperCase()}
                </Text>
              </View>
              <View style={styles.details}>
                <Text style={styles.eventTitle}>{event.title || "Untitled event"}</Text>
                <Text style={styles.eventDate}>{formatDate(date)}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#8a8f93" />
            </View>
          ))}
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
  emptyText: { color: "#777777", textAlign: "center", marginTop: 6 },
  list: { paddingTop: 22, paddingBottom: 120, gap: 12 },
  card: { minHeight: 76, borderRadius: 18, padding: 12, backgroundColor: "#ffffff", flexDirection: "row", alignItems: "center", shadowColor: "#000000", shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  datePill: { width: 50, height: 52, borderRadius: 14, backgroundColor: "#e0f1e7", alignItems: "center", justifyContent: "center" },
  dateDay: { color: "#168447", fontSize: 22, fontWeight: "800" },
  dateMonth: { color: "#168447", fontSize: 10, fontWeight: "700" },
  details: { flex: 1, paddingHorizontal: 12 },
  eventTitle: { color: "#202124", fontSize: 15, fontWeight: "700" },
  eventDate: { color: "#777777", fontSize: 12, marginTop: 5 },
};
