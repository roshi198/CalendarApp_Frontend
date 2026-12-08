import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

const integrations = [
  { key: "twilio", name: "Twilio", description: "Calls and text messages", icon: "call-outline" },
  { key: "apple_maps", name: "Apple Maps", description: "Places, locations, and directions", icon: "map-outline" },
  { key: "google_calendar", name: "Google Calendar", description: "Sync events and invitations", icon: "calendar-outline" },
  { key: "google_maps", name: "Google Maps", description: "Places and travel information", icon: "navigate-outline" },
  { key: "google_places", name: "Google Places", description: "Restaurant and business search", icon: "location-outline" },
];

export function SettingsPage({ connections, onConnect }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Connect services used by your automations</Text>

      <ScrollView contentContainerStyle={styles.list}>
        <Text style={styles.sectionTitle}>Integrations</Text>
        {integrations.map((integration) => {
          const connected = Boolean(connections[integration.key]);
          return (
            <View key={integration.key} style={styles.card}>
              <View style={styles.iconCircle}>
                <Ionicons name={integration.icon} size={22} color="#168447" />
              </View>
              <View style={styles.details}>
                <Text style={styles.name}>{integration.name}</Text>
                <Text style={styles.description}>{integration.description}</Text>
                <Text style={styles.security}>Credentials stay on the backend</Text>
              </View>
              <Pressable
                style={[styles.connectButton, connected && styles.connectedButton]}
                onPress={() => onConnect(integration.key)}
              >
                <Text style={[styles.connectText, connected && styles.connectedText]}>
                  {connected ? "Connected" : "Connect"}
                </Text>
              </Pressable>
            </View>
          );
        })}
        <Text style={styles.note}>
          Connections are shown here as setup points. API keys and OAuth tokens
          should be entered and stored by the backend, never in the mobile app.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = {
  screen: { flex: 1, padding: 22, backgroundColor: "#f5f5f5" },
  title: { color: "#202124", fontSize: 32, fontWeight: "800" },
  subtitle: { color: "#777777", fontSize: 14, marginTop: 5 },
  list: { paddingTop: 22, paddingBottom: 120, gap: 12 },
  sectionTitle: { color: "#777777", fontSize: 13, fontWeight: "700", textTransform: "uppercase", letterSpacing: 1, marginBottom: 2 },
  card: { minHeight: 90, borderRadius: 18, padding: 14, backgroundColor: "#ffffff", flexDirection: "row", alignItems: "center", shadowColor: "#000000", shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  iconCircle: { width: 42, height: 42, borderRadius: 21, backgroundColor: "#e0f1e7", alignItems: "center", justifyContent: "center" },
  details: { flex: 1, paddingHorizontal: 12 },
  name: { color: "#202124", fontSize: 15, fontWeight: "700" },
  description: { color: "#656a6e", fontSize: 12, marginTop: 4 },
  security: { color: "#9a9da0", fontSize: 10, marginTop: 5 },
  connectButton: { borderRadius: 15, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: "#168447" },
  connectedButton: { backgroundColor: "#e0f1e7" },
  connectText: { color: "#ffffff", fontSize: 11, fontWeight: "700" },
  connectedText: { color: "#168447" },
  note: { color: "#777777", fontSize: 12, lineHeight: 18, paddingHorizontal: 3, paddingTop: 4 },
};
