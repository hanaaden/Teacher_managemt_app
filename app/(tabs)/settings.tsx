// app/settings.tsx
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SettingsScreen() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => router.replace("/Login"),
        },
      ]
    );
  };

  const handleProfile = () => {
    router.push("/profile");
  };

  return (
    <LinearGradient
      colors={["#4b7bec", "#a29bfe"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>
            Customize your account and preferences
          </Text>
        </View>

        <TouchableOpacity style={styles.card} onPress={handleProfile}>
          <Text style={styles.cardTitle}>Profile</Text>
          <Text style={styles.cardSub}>View and edit your profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={handleLogout}>
          <Text style={[styles.cardTitle, { color: "#e74c3c" }]}>Logout</Text>
          <Text style={styles.cardSub}>Sign out of your account</Text>
        </TouchableOpacity>

      

        <TouchableOpacity style={styles.card} onPress={() => Alert.alert("Coming Soon")}>
          <Text style={styles.cardTitle}>version</Text>
          <Text style={styles.cardSub}>v1.10.02</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#dfe6ff",
    marginTop: 6,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2d3436",
  },
  cardSub: {
    fontSize: 14,
    color: "#636e72",
    marginTop: 4,
  },
});
