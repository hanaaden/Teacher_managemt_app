import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as Animatable from "react-native-animatable";

type Result = {
  name: string;
  marks: number;
  total: number;
};

export default function ExamScreen() {
  const [studentName, setStudentName] = useState("");
  const [marks, setMarks] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const totalMarks = 100; // default total marks

  const handleSubmit = () => {
    if (!studentName || !marks) {
      Alert.alert("Error", "Please enter student name and marks");
      return;
    }

    const marksNum = parseFloat(marks);
    if (isNaN(marksNum) || marksNum < 0 || marksNum > totalMarks) {
      Alert.alert("Error", `Marks must be between 0 and ${totalMarks}`);
      return;
    }

    setResults([{ name: studentName, marks: marksNum, total: totalMarks }, ...results]);
    setStudentName("");
    setMarks("");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Animatable.Text animation="fadeInDown" style={styles.title}>
        Exam Marks
      </Animatable.Text>

      {/* Input Form */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Student Name"
          value={studentName}
          onChangeText={setStudentName}
        />
        <TextInput
          style={styles.input}
          placeholder="Marks"
          value={marks}
          onChangeText={setMarks}
          keyboardType="numeric"
        />
        <LinearGradient
          colors={["#4b7bec", "#3867d6"]}
          style={styles.submitButton}
        >
          <TouchableOpacity onPress={handleSubmit} style={{ flex: 1, alignItems: "center" }}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>

      {/* Results */}
      <Text style={styles.sectionTitle}>Results</Text>
      <FlatList
        data={results}
        keyExtractor={(item, index) => item.name + index}
        renderItem={({ item }) => (
          <Animatable.View animation="fadeInUp" style={styles.resultCard}>
            <Text style={styles.resultName}>{item.name}</Text>
            <Text style={styles.resultMarks}>
              {item.marks}/{item.total} ({((item.marks / item.total) * 100).toFixed(1)}%)
            </Text>
          </Animatable.View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#eef2f7" },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  form: { marginBottom: 30 },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  submitButton: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  submitText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  sectionTitle: { fontSize: 20, fontWeight: "700", marginBottom: 10 },
  resultCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  resultName: { fontSize: 16, fontWeight: "600" },
  resultMarks: { fontSize: 16, fontWeight: "600", color: "#4b7bec" },
});
