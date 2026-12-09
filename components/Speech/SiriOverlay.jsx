import React from "react";
import { Pressable, Text, View } from "react-native";

export function SiriOverlay({
  visible,
  listening,
  transcript,
  response,
  taskStep,
  onDismiss,
}) {
  if (!visible) return null;

  return (
    <Pressable onPress={onDismiss} style={styles.overlay}>
      <View style={styles.closeRow}>
        <Pressable onPress={onDismiss} style={styles.closeButton}>
          <Text style={styles.closeText}>×</Text>
        </Pressable>
      </View>
      <View style={styles.bubbleStack}>
        <View style={styles.statusBubble}>
          <View style={[styles.dot, listening && styles.dotActive]} />
          <Text style={styles.statusText}>
            {listening ? "Listening" : taskStep || "Assistant"}
          </Text>
        </View>

        {!!transcript && (
          <View style={styles.userBubble}>
            <Text style={styles.userText}>{transcript}</Text>
          </View>
        )}

        {!!response && (
          <View style={styles.assistantBubble}>
            <Text style={styles.assistantText}>{response}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = {
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 20,
    backgroundColor: "rgba(25, 29, 32, 0.18)",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  bubbleStack: { width: "100%", maxWidth: 350, alignItems: "center", gap: 9 },
  closeRow: { width: "100%", alignItems: "flex-end", paddingTop: 18, paddingRight: 16 },
  closeButton: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(255,255,255,0.94)" },
  closeText: { color: "#4f555a", fontSize: 27, lineHeight: 29, fontWeight: "300" },
  statusBubble: { flexDirection: "row", alignItems: "center", borderRadius: 18, paddingHorizontal: 13, paddingVertical: 7, backgroundColor: "rgba(255,255,255,0.94)" },
  dot: { width: 7, height: 7, borderRadius: 4, marginRight: 7, backgroundColor: "#8b9297" },
  dotActive: { backgroundColor: "#168447" },
  statusText: { color: "#555b60", fontSize: 12, fontWeight: "700" },
  userBubble: { alignSelf: "flex-end", maxWidth: "88%", borderRadius: 19, borderBottomRightRadius: 5, paddingHorizontal: 14, paddingVertical: 9, backgroundColor: "#3f454a" },
  userText: { color: "#ffffff", fontSize: 13, lineHeight: 18 },
  assistantBubble: { alignSelf: "flex-start", maxWidth: "92%", borderRadius: 19, borderBottomLeftRadius: 5, paddingHorizontal: 14, paddingVertical: 9, backgroundColor: "rgba(255,255,255,0.96)" },
  assistantText: { color: "#303438", fontSize: 13, lineHeight: 18 },
};
