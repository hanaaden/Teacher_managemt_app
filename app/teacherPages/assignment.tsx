import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as Animatable from "react-native-animatable";

// Dummy assignments
const ASSIGNMENTS = [
  { id: "1", title: "Math Homework 1" },
  { id: "2", title: "Science Project 2" },
  { id: "3", title: "English Essay 3" },
  { id: "4", title: "History Assignment 4" },
];

export default function AssignmentsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assignments</Text>

      <FlatList
        data={ASSIGNMENTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <Animatable.View animation="fadeInUp" style={styles.card}>
            <Text style={styles.assignmentTitle}>{item.title}</Text>
            <TouchableOpacity
              style={styles.viewButton}
              onPress={() =>
                router.push({
                  pathname: "./assignmentDetails",
                  params: { assignmentId: item.id, title: item.title },
                })
              }
            >
              <Text style={styles.viewButtonText}>View Submissions</Text>
            </TouchableOpacity>
          </Animatable.View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#eef2f7" },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  assignmentTitle: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  viewButton: {
    backgroundColor: "#4b7bec",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  viewButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
