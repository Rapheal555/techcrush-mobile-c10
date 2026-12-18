import { MyInput } from "@/components/MyInput";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "@/store/userStore";

export default function Home() {
   const { email, firstName } = useUser((state) => state);
  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <Text style={{ fontSize: 24 }}>Welcome to Home page {firstName}</Text>
          <Text style={{ fontSize: 24 }}>Your email is: {email}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
