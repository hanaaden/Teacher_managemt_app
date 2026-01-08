import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity
} from "react-native";
import * as Animatable from "react-native-animatable";

// Dummy student list
const STUDENTS = [
  "Ahmed",
  "Fatima",
  "Hassan",
  "Aisha",
  "Mohamed",
  "Zahra",
  "Ali",
  "Khadija",
];

export default function AttendanceScreen() {
  const [attendance, setAttendance] = useState<Record<string, boolean>>(
    STUDENTS.reduce((acc, student) => ({ ...acc, [student]: false }), {})
  );

  const toggleAttendance = (name: string) => {
    setAttendance({ ...attendance, [name]: !attendance[name] });
  };

  const resetAttendance = () => {
    setAttendance(STUDENTS.reduce((acc, student) => ({ ...acc, [student]: false }), {}));
  };

  const presentCount = Object.values(attendance).filter(Boolean).length;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Animatable.Text animation="fadeInDown" style={styles.title}>
        Attendance
      </Animatable.Text>
      <Text style={styles.subtitle}>
        Present: {presentCount} / {STUDENTS.length}
      </Text>

      <FlatList
        data={STUDENTS}
        keyExtractor={(item) => item}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => (
          <Animatable.View animation="fadeInUp" style={styles.card}>
            <Text style={styles.studentName}>{item}</Text>
            <TouchableOpacity
              style={[
                styles.checkbox,
                attendance[item] ? styles.checked : styles.unchecked,
              ]}
              onPress={() => toggleAttendance(item)}
            >
              {attendance[item] && <Ionicons name="checkmark" size={20} color="#fff" />}
            </TouchableOpacity>
          </Animatable.View>
        )}
      />

      <TouchableOpacity style={styles.resetButton} onPress={resetAttendance}>
        <Text style={styles.resetButtonText}>Reset Attendance</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#eef2f7",
  },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 6 },
  subtitle: { fontSize: 16, color: "#666", textAlign: "center", marginBottom: 20 },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  studentName: { fontSize: 16, fontWeight: "600" },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  checked: { backgroundColor: "#4b7bec" },
  unchecked: { backgroundColor: "#dfe6e9" },
  resetButton: {
    backgroundColor: "#ff6b6b",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },
  resetButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
