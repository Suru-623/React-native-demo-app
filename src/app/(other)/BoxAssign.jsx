import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function BoxAssign() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.box1}>
          <Text>BoxAssign</Text>
        </View>
        <View style={styles.box2}>
          <Text>BoxAssign</Text>
        </View>
        <View style={styles.box3}>
          <Text>BoxAssign</Text>
        </View>
        <View style={styles.box1}>
          <Text>BoxAssign</Text>
        </View>
        <View style={styles.box2}>
          <Text>BoxAssign</Text>
        </View>
        <View style={styles.box3}>
          <Text>BoxAssign</Text>
        </View>
        <View style={styles.box1}>
          <Text>BoxAssign</Text>
        </View>
        <View style={styles.box2}>
          <Text>BoxAssign</Text>
        </View>
        <View style={styles.box3}>
          <Text>BoxAssign</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  box1: {
    flex: 1,
    backgroundColor: "red",
    width: 300,
    opacity: 0.8,
    height: 100,
  },
  box2: {
    flex: 1,
    backgroundColor: "blue",
    width: 300,
    height: 100,
  },
  box3: {
    flex: 1,
    backgroundColor: "yellow",
    width: 300,
    height: 100,
  },
});
