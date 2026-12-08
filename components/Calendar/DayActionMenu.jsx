import React from "react";
import { Modal, Pressable, Text, View } from "react-native";

export function DayActionMenu({ visible, day, onClose, onAction }) {
  if (!day) return null;

  const dateLabel = new Date(day.year, day.month - 1, day.day).toLocaleDateString(
    undefined,
    { weekday: "long", month: "long", day: "numeric", year: "numeric" },
  );

  const actions = [
    { key: "manual", label: "Add manual event", icon: "+" },
    { key: "ai", label: "Add event with AI", icon: "✦" },
    { key: "modify", label: "Modify event", icon: "↗" },
    { key: "remove", label: "Remove event", icon: "−" },
  ];

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.menu} onPress={(event) => event.stopPropagation()}>
          <Text style={styles.title}>{dateLabel}</Text>
          <Text style={styles.subtitle}>What would you like to do?</Text>
          {actions.map((action) => (
            <Pressable
              key={action.key}
              style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
              onPress={() => onAction(action.key)}
            >
              <Text style={styles.actionIcon}>{action.icon}</Text>
              <Text style={styles.actionText}>{action.label}</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          ))}
          <Pressable style={styles.cancel} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = {
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.25)",
    padding: 12,
  },
  menu: {
    borderRadius: 24,
    padding: 18,
    backgroundColor: "#ffffff",
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -2 },
    elevation: 10,
  },
  title: {
    color: "#202124",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    color: "#777777",
    fontSize: 13,
    textAlign: "center",
    marginTop: 3,
    marginBottom: 12,
  },
  action: {
    minHeight: 54,
    borderRadius: 14,
    backgroundColor: "#f2f3f4",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginTop: 8,
  },
  actionPressed: {
    backgroundColor: "#e0e2e4",
  },
  actionIcon: {
    width: 28,
    color: "#168447",
    fontSize: 22,
    textAlign: "center",
  },
  actionText: {
    flex: 1,
    color: "#202124",
    fontSize: 16,
    marginLeft: 10,
  },
  chevron: {
    color: "#8a8a8a",
    fontSize: 26,
  },
  cancel: {
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 2,
  },
  cancelText: {
    color: "#168447",
    fontSize: 16,
    fontWeight: "700",
  },
};
