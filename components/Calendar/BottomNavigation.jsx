import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

const tabs = [
  { key: "tasks", label: "Tasks", icon: "checkmark-circle-outline" },
  { key: "reminders", label: "Reminders", icon: "notifications-outline" },
  { key: "calendar", label: "Calendar", icon: "calendar-outline" },
  { key: "settings", label: "Settings", icon: "settings-outline" },
];

export function BottomNavigation({
  activeTab,
  onTabPress,
  onMicPress,
  isListening,
  voiceContent,
}) {
  return (
    <View style={styles.bar}>
      <View style={styles.sideTabs}>
        {tabs.slice(0, 2).map((tab) => (
          <TabButton
            key={tab.key}
            tab={tab}
            active={activeTab === tab.key}
            onPress={() => onTabPress(tab.key)}
          />
        ))}
      </View>

      <View style={styles.voiceSlot}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={isListening ? "Stop listening" : "Speak"}
          onPress={onMicPress}
          style={[styles.micButton, isListening && styles.micButtonActive]}
        >
          <Ionicons
            name={isListening ? "stop" : "mic-outline"}
            size={28}
            color="#ffffff"
          />
        </TouchableOpacity>
        <Text style={styles.micLabel}>{isListening ? "Listening" : "Speak"}</Text>
        {voiceContent}
      </View>

      <View style={styles.sideTabs}>
        {tabs.slice(2).map((tab) => (
          <TabButton
            key={tab.key}
            tab={tab}
            active={activeTab === tab.key}
            onPress={() => onTabPress(tab.key)}
          />
        ))}
      </View>
    </View>
  );
}

function TabButton({ tab, active, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.tab}>
      <Ionicons
        name={tab.icon}
        size={22}
        color={active ? "#168447" : "#5f6368"}
      />
      <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
        {tab.label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = {
  bar: {
    minHeight: 108,
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    backgroundColor: "#f5f5f5",
    borderTopWidth: 1,
    borderTopColor: "#d1d1d1",
  },
  sideTabs: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
  },
  tab: {
    minWidth: 58,
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 2,
  },
  tabLabel: {
    color: "#5f6368",
    fontSize: 10,
  },
  tabLabelActive: {
    color: "#168447",
    fontWeight: "700",
  },
  voiceSlot: {
    width: 92,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  micButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3f454a",
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  micButtonActive: {
    backgroundColor: "#168447",
  },
  micLabel: {
    marginTop: 3,
    color: "#5f6368",
    fontSize: 10,
  },
};
