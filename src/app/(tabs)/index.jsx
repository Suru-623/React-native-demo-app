import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ListEg from "../(other)/ListEg";
import Application from "../Application";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-xl font-bold text-blue-500">
          Welcome to React Native!!
        </Text>
        <Image
          style={{ height: 300, width: 200 }}
          source={{ uri: "https://picsum.org/id/179363399/800/600.jpg" }}
        />
        <Application />
        <ListEg />
      </View>
    </SafeAreaView>
  );
}
