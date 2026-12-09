import { MyInput } from "@/components/MyInput";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <MyInput title="First Name" placeholder="Enter name" />
         <Text style={{fontSize:30}}>
            Welcome to Home page
         </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
