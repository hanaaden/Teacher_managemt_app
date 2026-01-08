import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";

const features = [
  {
    name: "Assignments",
    description: "View all assignments",
    icon: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png",
  },
  {
    name: "Fees",
    description: "Check student fees",
    icon: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png",
  },
  {
    name: "Attendance",
    description: "Track attendance",
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  },
  {
    name: "Students",
    description: "Student list & info",
    icon: "https://cdn-icons-png.flaticon.com/512/921/921347.png",
  },
  {
    name: "Settings",
    description: "App settings",
    icon: "https://cdn-icons-png.flaticon.com/512/3524/3524659.png",
  },
];

export default function Dashboard() {
    const onPressFeature = (name) => {
    Alert.alert(`${name} pressed`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Student App Dashboard</Text>

      {features.map((feature, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => onPressFeature(feature.name)}
          activeOpacity={0.8}
        >
          <Image source={{ uri: feature.icon }} style={styles.icon} />
          <Text style={styles.cardTitle}>{feature.name}</Text>
          <Text style={styles.cardDescription}>{feature.description}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f4f6fb",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
    color: "#222",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  icon: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
    color: "#111",
  },
  cardDescription: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
  },
});