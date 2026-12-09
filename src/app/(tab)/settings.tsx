import { MyInput } from "@/components/MyInput";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <MyInput title="First Name" placeholder="Enter name" />
          <Text style={{ fontSize: 30 }}>Welcome to Settings page</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
