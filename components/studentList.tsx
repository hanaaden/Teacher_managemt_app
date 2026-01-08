import { FlatList } from "react-native";
import StudentItem from "./StudentItem";

const STUDENTS = [
  { id: "1", name: "Ayaan Mohamed" },
  { id: "2", name: "Hodan Ali" },
  { id: "3", name: "Abdi Noor" },
  { id: "4", name: "Safiya Hassan" },
  { id: "5", name: "Yusuf Warsame" },
    { id: "6", name: "Nadira Abdi" },
    { id: "7", name: "Ibrahim Ahmed" },
    { id: "8", name: "Layla Mohamed" },
    { id: "9", name: "Khadija Farah" },
    { id: "10", name: "Mohamed Abdirahman" },
    { id: "11", name: "Amina Yusuf" },
    { id: "12", name: "Ismail Aden" },
    { id: "13", name: "Zahra Osman" },
    { id: "14", name: "Abdirahman Ali" },
    { id: "15", name: "Hawa Abdi" },
    { id: "16", name: "Said Mohamed" },
    { id: "17", name: "Fadumo Hassan" },
    { id: "18", name: "Abdulahi Warsame" },
    { id: "19", name: "Roda Ahmed" },
    { id: "20", name: "Jama Abdirahman" }, 
    { id: "21", name: "Sahra Ali" },
    { id: "22", name: "Mahad Mohamed" },
    { id: "23", name: "Kaltun Yusuf" },
    { id: "24", name: "Abdullahi Abdi" },
    { id: "25", name: "Nasteexo Hassan" },
    { id: "26", name: "Yasmin Warsame" },
    { id: "27", name: "Abdirizak Ahmed" },
    { id: "28", name: "Fartun Mohamed" },
    { id: "29", name: "Hassan Abdirahman" },
    { id: "30", name: "Sagal Ali" },{ id: "31",
    name: "Ikran Yusuf" },

];

export default function StudentList() {
  return (
    <FlatList
      data={STUDENTS}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <StudentItem name={item.name} id={item.id} />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
}