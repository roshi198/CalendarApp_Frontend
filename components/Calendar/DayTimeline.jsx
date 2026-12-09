import React from "react";
import { Modal, Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

const HOURS = Array.from({ length: 18 }, (_, index) => index + 6);

function eventDateParts(event) {
  const match = String(event.start || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
  }
  const parsed = new Date(event.start);
  return { year: parsed.getFullYear(), month: parsed.getMonth() + 1, day: parsed.getDate() };
}

function eventTime(event) {
  const match = String(event.start || "").match(/T(\d{2}):(\d{2})/);
  if (match) return `${match[1]}:${match[2]}`;
  return "All day";
}

function hourForEvent(event) {
  const match = String(event.start || "").match(/T(\d{2}):/);
  return match ? Number(match[1]) : -1;
}

function formatHour(hour) {
  if (hour === 0) return "12 AM";
  if (hour === 12) return "12 PM";
  return `${hour > 12 ? hour - 12 : hour} ${hour > 11 ? "PM" : "AM"}`;
}

export function DayTimeline({
  visible,
  day,
  events,
  mode,
  onClose,
  onEventPress,
  onDelete,
}) {
  if (!day) return null;

  const dayEvents = events.filter((event) => {
    const parts = eventDateParts(event);
    return parts.day === day.day && parts.month === day.month && parts.year === day.year;
  });
  const allDayEvents = dayEvents.filter(
    (event) => event.all_day || hourForEvent(event) < 0,
  );

  const dateLabel = new Date(day.year, day.month - 1, day.day).toLocaleDateString(
    undefined,
    { weekday: "long", month: "short", day: "numeric", year: "numeric" },
  );

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.screen}>
        <View style={styles.header}>
          <Pressable onPress={onClose} style={styles.headerButton}>
            <Ionicons name="chevron-down" size={26} color="#168447" />
          </Pressable>
          <View style={styles.headerTitle}>
            <Text style={styles.title}>{dateLabel}</Text>
            <Text style={styles.subtitle}>
              {dayEvents.length ? `${dayEvents.length} event${dayEvents.length === 1 ? "" : "s"}` : "No events"}
            </Text>
          </View>
          <View style={styles.headerButton} />
        </View>

        <ScrollView contentContainerStyle={styles.timeline}>
          {allDayEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              mode={mode}
              onPress={() => onEventPress(event)}
              onDelete={() => onDelete(event)}
            />
          ))}

          {HOURS.map((hour) => {
            const hourEvents = dayEvents.filter((event) => hourForEvent(event) === hour);
            return (
              <View key={hour} style={styles.hourRow}>
                <Text style={styles.hourLabel}>{formatHour(hour)}</Text>
                <View style={styles.hourTrack}>
                  {hourEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      mode={mode}
                      onPress={() => onEventPress(event)}
                      onDelete={() => onDelete(event)}
                    />
                  ))}
                </View>
              </View>
            );
          })}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

function EventCard({ event, mode, onPress, onDelete }) {
  return (
    <Pressable style={styles.eventCard} onPress={onPress}>
      <View style={styles.eventAccent} />
      <View style={styles.eventDetails}>
        <Text style={styles.eventTitle}>{event.title || "Untitled event"}</Text>
        <Text style={styles.eventTime}>{eventTime(event)}</Text>
      </View>
      {mode === "remove" ? (
        <Pressable onPress={onDelete} style={styles.deleteButton}>
          <Ionicons name="trash-outline" size={19} color="#c43e3e" />
        </Pressable>
      ) : (
        <Ionicons name="chevron-forward" size={18} color="#7c8790" />
      )}
    </Pressable>
  );
}

const styles = {
  screen: { flex: 1, backgroundColor: "#f5f5f5" },
  header: {
    minHeight: 76,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#dddddd",
  },
  headerButton: { width: 42, alignItems: "center" },
  headerTitle: { flex: 1, alignItems: "center" },
  title: { color: "#202124", fontSize: 18, fontWeight: "700" },
  subtitle: { color: "#777777", fontSize: 13, marginTop: 3 },
  timeline: { paddingVertical: 12, paddingRight: 12 },
  hourRow: { minHeight: 76, flexDirection: "row" },
  hourLabel: { width: 64, paddingTop: 3, paddingRight: 8, color: "#73777b", fontSize: 12, textAlign: "right" },
  hourTrack: { flex: 1, minHeight: 76, borderTopWidth: 1, borderTopColor: "#dddddd", paddingTop: 7, paddingLeft: 10 },
  eventCard: { minHeight: 58, borderRadius: 12, backgroundColor: "#dff1e7", flexDirection: "row", alignItems: "center", paddingRight: 10, marginBottom: 6 },
  eventAccent: { width: 5, alignSelf: "stretch", borderTopLeftRadius: 12, borderBottomLeftRadius: 12, backgroundColor: "#168447" },
  eventDetails: { flex: 1, paddingHorizontal: 11 },
  eventTitle: { color: "#164d32", fontSize: 15, fontWeight: "700" },
  eventTime: { color: "#47735a", fontSize: 12, marginTop: 4 },
  deleteButton: { padding: 8 },
};
