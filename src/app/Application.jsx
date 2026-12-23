import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";

export default function Application() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  // const handleSubmit = () => {
  //   setLoading(true);

  //   // Simulate a submit action
  //   setTimeout(() => {
  //     setLoading(false);

  //     if (Platform.OS === "web") {
  //       alert("Form submitted successfully!");
  //     } else {
  //       Alert.alert("Success", "Form submitted successfully!");
  //     }
  //   }, 1500);
  // };

  const handleSubmit = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (Platform.OS === "web") {
        alert("Form submitted successfully!");

        // Navigate after clicking OK
        router.push("/(other)/BoxAssign");
      } else {
        Alert.alert("Success", "Form submitted successfully!", [
          {
            text: "OK",
            onPress: () => {
              router.push("/(other)/BoxAssign");
            },
          },
        ]);
      }
    }, 1500);
  };

  const showAlert = () => {
    if (Platform.OS === "web") {
      alert("Pressed!");
    } else {
      Alert.alert("Pressed!");
    }
  };

  return (
    <View className="items-center justify-center bg-white">
      <TouchableOpacity
        style={{ backgroundColor: "blue", borderRadius: 3 }}
        onPress={() => Alert.alert("Pressed!")}
      >
        <Text style={{ color: "white" }}>Click me</Text>
      </TouchableOpacity>
      <TouchableHighlight
        style={{ backgroundColor: "yellow", borderRadius: 3, color: "white" }}
        onPress={() => router.push("/(other)/ListEg")}
      >
        <Text style={{ color: "blue" }}>Highlighted Button</Text>
      </TouchableHighlight>

      <Pressable
        disabled={loading}
        onPress={handleSubmit}
        style={({ pressed }) => ({
          backgroundColor: loading ? "#999" : pressed ? "#1D4ED8" : "#2563EB",
          padding: 15,
          borderRadius: 8,
          opacity: pressed && !loading ? 0.8 : 1,
        })}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          {loading ? "Submitting..." : "Submit"}
        </Text>
      </Pressable>
    </View>
  );
}
