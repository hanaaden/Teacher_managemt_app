import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as Animatable from "react-native-animatable";

type Feature = {
  name: string;
  description: string;
  icon: string;
  route: string;
};

const features: Feature[] = [
  {
    name: "Assignments",
    description: "Create & review assignments",
    icon: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png",
    route: "/teacherPages/assignment", // Make sure this file exists
  },
  {
    name: "Attendance",
    description: "Track student attendance",
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    route: "/teacherPages/attendence", // Separate file for attendance
  },
  {
    name: "Students",
    description: "View student profiles",
    icon: "https://cdn-icons-png.flaticon.com/512/921/921347.png",
    route: "/teacherPages/student", // Separate file for students
  },
  {
    name: "EXAM MARKS",
    description: "student exam marks",
    icon: "https://cdn-icons-png.flaticon.com/512/1828/1828817.png",
    route: "/teacherPages/exams", // Separate file for announcements
  },
];

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <Animatable.View animation="fadeInDown" style={styles.header}>
        <Text style={styles.welcome}>Good day 👋</Text>
        <Text style={styles.title}>Teacher Dashboard</Text>
        <Text style={styles.subtitle}>
          Manage your classroom efficiently
        </Text>
      </Animatable.View>

      {/* Quick Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>32</Text>
          <Text style={styles.statLabel}>Students</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Classes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Assignments</Text>
        </View>
      </View>

      {/* Feature Grid */}
      <View style={styles.grid}>
        {features.map((feature, index) => (
          <Animatable.View
            key={index}
            animation="fadeInUp"
            delay={index * 120}
            style={styles.cardWrapper}
          >
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => router.push(feature.route as any)}
            >
              <View style={styles.iconBox}>
                <Image source={{ uri: feature.icon }} style={styles.icon} />
              </View>
              <Text style={styles.cardTitle}>{feature.name}</Text>
              <Text style={styles.cardDescription}>
                {feature.description}
              </Text>
            </TouchableOpacity>
          </Animatable.View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 32,
    backgroundColor: "#f4f6fb",
  },

  /* Header */
  header: {
    backgroundColor: "#4f46e5",
    padding: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 20,
  },
  welcome: {
    color: "#c7d2fe",
    fontSize: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    marginTop: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#e0e7ff",
    marginTop: 6,
  },

  /* Stats */
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  statCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 16,
    alignItems: "center",
    width: "30%",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: "#4f46e5",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },

  /* Grid */
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    justifyContent: "space-between",
  },
  cardWrapper: {
    width: "48%",
    marginBottom: 16,
  },

  /* Feature Card */
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  iconBox: {
    backgroundColor: "#eef2ff",
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,
  },
  icon: {
    width: 36,
    height: 36,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },
});
