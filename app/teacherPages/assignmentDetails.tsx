import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Dummy students
const STUDENTS = [
  "Ahmed", "Fatima", "Hassan", "Aisha", "Mohamed", "Zahra", "Ali", "Khadija",
];

export default function AssignmentDetails() {
  const { assignmentId, title } = useLocalSearchParams<{ assignmentId: string; title: string }>();

  // Students who haven't submitted yet
  const [notSubmitted, setNotSubmitted] = useState(STUDENTS);
  const [submitted, setSubmitted] = useState<string[]>([]);

  const markAsSubmitted = (name: string) => {
    setNotSubmitted(notSubmitted.filter((s) => s !== name));
    setSubmitted([...submitted, name]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.sectionTitle}>Submitted</Text>
      {submitted.length === 0 && <Text style={styles.empty}>No submissions yet</Text>}
      <FlatList
        data={submitted}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.studentCard}>
            <Text style={styles.studentName}>{item}</Text>
          </View>
        )}
      />

      <Text style={styles.sectionTitle}>Not Submitted</Text>
      {notSubmitted.length === 0 && <Text style={styles.empty}>All students submitted!</Text>}
      <FlatList
        data={notSubmitted}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.studentCard}>
            <Text style={styles.studentName}>{item}</Text>
            <TouchableOpacity
              style={styles.markButton}
              onPress={() => markAsSubmitted(item)}
            >
              <Text style={styles.markButtonText}>Mark as Done</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#eef2f7" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  sectionTitle: { fontSize: 20, fontWeight: "700", marginTop: 20, marginBottom: 10 },
  empty: { fontStyle: "italic", color: "#666", marginBottom: 10 },
  studentCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  studentName: { fontSize: 16, fontWeight: "600" },
  markButton: {
    backgroundColor: "#4b7bec",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  markButtonText: { color: "#fff", fontWeight: "700" },
});
