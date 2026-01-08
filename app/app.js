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

export default function DashboardScreen() {
    const handlePress = (name) => { 
    Alert.alert(`${name} pressed`);
  };

  return (
    <View style={styles.container}>
      {/* Left Sidebar */}
      <View style={styles.sidebar}>
        {features.map((feature, index) => (
          <TouchableOpacity
            key={index}
            style={styles.sidebarItem}
            onPress={() => handlePress(feature.name)}
          >
            <Image source={{ uri: feature.icon }} style={styles.sidebarIcon} />
            <Text style={styles.sidebarText}>{feature.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to Student Dashboard</Text>
        <ScrollView contentContainerStyle={styles.cardsContainer}>
          {features.map((feature, index) => (
            <View key={index} style={styles.card}>
              <Image source={{ uri: feature.icon }} style={styles.icon} />
              <Text style={styles.cardTitle}>{feature.name}</Text>
              <Text style={styles.cardDescription}>{feature.description}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#f0f0f0",
  },
  sidebar: {
    width: 100,
    backgroundColor: "#6c5ce7",
    paddingVertical: 20,
    alignItems: "center",
  },
  sidebarItem: {
    marginBottom: 30,
    alignItems: "center",
  },
  sidebarIcon: {
    width: 40,
    height: 40,
    marginBottom: 5,
  },
  sidebarText: {
    color: "#fff",
    fontSize: 12,
    textAlign: "center",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 12,
    color: "#555",
    textAlign: "center",
  },
});