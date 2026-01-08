import { View, Text, StyleSheet } from "react-native";

type Props = {
  name: string;
  id: string;
};

export default function StudentItem({ name, id }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.id}>ID: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
  },
  id: {
    marginTop: 4,
    fontSize: 14,
    color: "#666",
  },
});