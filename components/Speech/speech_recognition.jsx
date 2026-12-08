import React, { useRef, useState } from "react";
import { Text, View } from "react-native";
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import { RequestPost } from "../Request/post";

let nativeListening = false;
let cancelRequested = false;

export async function startListening() {
  // Prevent multiple queued assistant turns from opening recognition twice.
  if (nativeListening) return true;

  const permission =
    await ExpoSpeechRecognitionModule.requestPermissionsAsync();
  if (!permission.granted) {
    console.warn("Speech recognition permission was not granted.");
    return false;
  }

  cancelRequested = false;
  ExpoSpeechRecognitionModule.start({
    lang: "en-US",
    interimResults: true,
    continuous: false,
  });
  nativeListening = true;
  return true;
}

export function stopListening() {
  cancelRequested = true;
  ExpoSpeechRecognitionModule.stop();
  nativeListening = false;
  return false;
}

export async function toggleListening() {
  if (nativeListening) {
    return stopListening();
  }
  return startListening();
}

// The calendar owns the microphone button. This component listens for the
// recognition events, submits the final transcript, and renders its bubble.
export function SendTranscript({
  updateRequestMessage,
  setRequestId,
  confirm,
  context,
  renderBubble = true,
  onTranscriptChange,
  onAutomationStarted,
  onListeningChange,
}) {
  const [recognizing, setRecognizing] = useState(false);
  const [displayTranscript, setDisplayTranscript] = useState("");
  const transcriptRef = useRef("");
  const bestTranscriptRef = useRef("");
  const sessionActiveRef = useRef(false);

  useSpeechRecognitionEvent("start", () => {
    transcriptRef.current = "";
    bestTranscriptRef.current = "";
    setDisplayTranscript("");
    onTranscriptChange?.("");
    sessionActiveRef.current = true;
    nativeListening = true;
    onListeningChange?.(true);
    setRecognizing(true);
  });

  useSpeechRecognitionEvent("result", (event) => {
    const results = event.results || [];
    const transcript = results
      .map((result) => result?.[0]?.transcript || result?.transcript || "")
      .filter(Boolean)
      .join(" ")
      .trim();

    if (transcript) {
      // iOS can emit a short final fragment after a longer interim result.
      // Keep the longest complete transcript observed in this session.
      if (transcript.length >= bestTranscriptRef.current.length) {
        bestTranscriptRef.current = transcript;
        transcriptRef.current = transcript;
        setDisplayTranscript(transcript);
        onTranscriptChange?.(transcript);
        console.log("Speech transcript:", transcript);
      }
    }
  });

  useSpeechRecognitionEvent("error", (event) => {
    if (event?.error === "no-speech") {
      cancelRequested = true;
    } else {
      console.error("Speech recognition error:", event);
    }
    nativeListening = false;
    onListeningChange?.(false);
    setRecognizing(false);
  });

  useSpeechRecognitionEvent("end", () => {
    // Some iOS builds can emit more than one end event. Only the first one
    // may submit the transcript for this recognition session.
    if (!sessionActiveRef.current) return;
    sessionActiveRef.current = false;
    nativeListening = false;
    onListeningChange?.(false);
    setRecognizing(false);

    if (cancelRequested) {
      transcriptRef.current = "";
      bestTranscriptRef.current = "";
      setDisplayTranscript("");
      onTranscriptChange?.("");
      return;
    }

    const finalTranscript = bestTranscriptRef.current.trim() || transcriptRef.current.trim();
    transcriptRef.current = "";

    if (finalTranscript) {
      setDisplayTranscript(finalTranscript);
      onTranscriptChange?.(finalTranscript);
      onAutomationStarted?.(finalTranscript);
      updateRequestMessage(finalTranscript);
      RequestPost(finalTranscript, setRequestId, confirm, context).catch(
        console.error,
      );
    } else {
      console.warn("Speech recognition ended without a transcript.");
    }
  });

  if (!renderBubble || (!recognizing && !displayTranscript)) return null;

  return (
    <View
      style={{
        maxWidth: 270,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 18,
        backgroundColor: recognizing ? "#e0f1e7" : "#e8e9ea",
        shadowColor: "#000000",
        shadowOpacity: 0.08,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 1 },
        elevation: 2,
      }}
    >
      <Text style={{ color: "#4f555a", fontSize: 12, textAlign: "center" }}>
        {recognizing ? displayTranscript || "Listening…" : displayTranscript}
      </Text>
    </View>
  );
}

export const GetTranscript = () => null;
export const GetResponse = () => null;
