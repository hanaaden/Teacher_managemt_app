import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as Animatable from "react-native-animatable";

type Student = {
  id: string;
  name: string;
  class: string;
  avatar?: string;
};

const STUDENTS: Student[] = [ { id: "1", name: "Ayaan Mohamed", class: "1A", avatar: "https://i.pravatar.cc/150?img=1" }, { id: "2", name: "Hodan Ali", class: "1A", avatar: "https://i.pravatar.cc/150?img=2" }, { id: "3", name: "Abdi Noor", class: "1B", avatar: "https://i.pravatar.cc/150?img=3" }, { id: "4", name: "Safiya Hassan", class: "1B", avatar: "https://i.pravatar.cc/150?img=4" }, { id: "5", name: "Yusuf Warsame", class: "1C", avatar: "https://i.pravatar.cc/150?img=5" }, { id: "6", name: "Nadira Abdi", class: "1C", avatar: "https://i.pravatar.cc/150?img=6" }, { id: "7", name: "Ibrahim Ahmed", class: "1D", avatar: "https://i.pravatar.cc/150?img=7" }, { id: "8", name: "Layla Mohamed", class: "1D", avatar: "https://i.pravatar.cc/150?img=8" }, { id: "9", name: "Khadija Farah", class: "1A", avatar: "https://i.pravatar.cc/150?img=9" }, { id: "10", name: "Mohamed Abdirahman", class: "1B", avatar: "https://i.pravatar.cc/150?img=10" }, { id: "11", name: "Amina Yusuf", class: "1C", avatar: "https://i.pravatar.cc/150?img=11" }, { id: "12", name: "Ismail Aden", class: "1D", avatar: "https://i.pravatar.cc/150?img=12" }, { id: "13", name: "Zahra Osman", class: "1A", avatar: "https://i.pravatar.cc/150?img=13" }, { id: "14", name: "Abdirahman Ali", class: "1B", avatar: "https://i.pravatar.cc/150?img=14" }, { id: "15", name: "Hawa Abdi", class: "1C", avatar: "https://i.pravatar.cc/150?img=15" }, { id: "16", name: "Said Mohamed", class: "1D", avatar: "https://i.pravatar.cc/150?img=16" }, { id: "17", name: "Fadumo Hassan", class: "1A", avatar: "https://i.pravatar.cc/150?img=17" }, { id: "18", name: "Abdulahi Warsame", class: "1B", avatar: "https://i.pravatar.cc/150?img=18" }, { id: "19", name: "Roda Ahmed", class: "1C", avatar: "https://i.pravatar.cc/150?img=19" }, { id: "20", name: "Jama Abdirahman", class: "1D", avatar: "https://i.pravatar.cc/150?img=20" }, { id: "21", name: "Sahra Ali", class: "1A", avatar: "https://i.pravatar.cc/150?img=21" }, { id: "22", name: "Mahad Mohamed", class: "1B", avatar: "https://i.pravatar.cc/150?img=22" }, { id: "23", name: "Kaltun Yusuf", class: "1C", avatar: "https://i.pravatar.cc/150?img=23" }, { id: "24", name: "Abdullahi Abdi", class: "1D", avatar: "https://i.pravatar.cc/150?img=24" }, { id: "25", name: "Nasteexo Hassan", class: "1A", avatar: "https://i.pravatar.cc/150?img=25" }, { id: "26", name: "Yasmin Warsame", class: "1B", avatar: "https://i.pravatar.cc/150?img=26" }, { id: "27", name: "Abdirizak Ahmed", class: "1C", avatar: "https://i.pravatar.cc/150?img=27" }, { id: "28", name: "Fartun Mohamed", class: "1D", avatar: "https://i.pravatar.cc/150?img=28" }, { id: "29", name: "Hassan Abdirahman", class: "1A", avatar: "https://i.pravatar.cc/150?img=29" }, { id: "30", name: "Sagal Ali", class: "1B", avatar: "https://i.pravatar.cc/150?img=30" }, { id: "31", name: "Ikran Yusuf", class: "1C", avatar: "https://i.pravatar.cc/150?img=31" }, ];

export default function StudentsScreen() {
  const [search, setSearch] = useState("");

  const filteredStudents = STUDENTS.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const showDetails = (student: Student) => {
    Alert.alert("Student Details", `${student.name}\nClass: ${student.class}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={["#4b7bec", "#a29bfe"]} style={styles.header}>
        <Text style={styles.headerTitle}>Students</Text>
        <Text style={styles.headerSubtitle}>Manage and view all students</Text>
      </LinearGradient>

      {/* Search */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search by name..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Students List */}
      <FlatList<Student>
        data={filteredStudents}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item, index }) => (
          <Animatable.View
            animation="fadeInUp"
            delay={index * 80}
            style={styles.cardWrapper}
          >
            <TouchableOpacity style={styles.card} onPress={() => showDetails(item)}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.class}>{item.class}</Text>
              </View>
            </TouchableOpacity>
          </Animatable.View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#eef2f7" },

  header: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 16,
  },
  headerTitle: { fontSize: 28, fontWeight: "700", color: "#fff" },
  headerSubtitle: { fontSize: 14, color: "#e0e7ff", marginTop: 4 },

  searchInput: {
    marginHorizontal: 20,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  cardWrapper: { marginHorizontal: 20, marginBottom: 12 },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },

  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 16 },
  info: {},
  name: { fontSize: 18, fontWeight: "700", color: "#2d3436" },
  class: { fontSize: 14, color: "#636e72", marginTop: 2 },
});
