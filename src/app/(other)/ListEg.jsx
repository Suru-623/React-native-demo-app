import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";

const students = [
  { id: "1", name: "Rahul", course: "React Native" },
  { id: "2", name: "Priya", course: "JavaScript" },
  { id: "3", name: "Amit", course: "Python" },
  { id: "4", name: "Sneha", course: "React" },
];

export default function ListEg() {
  return (
    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.heading}>Student List</Text>

        {/* <FlatList
          data={students}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>

              <Text style={styles.course}>{item.course}</Text>
            </View>
          )}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        /> */}
        <FlatList
          data={students}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.container}>
              <Text>{item.name}</Text>
              <Text>{item.course}</Text>
            </View>
          )}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  course: {
    fontSize: 14,
    color: "gray",
    marginTop: 5,
  },
});
