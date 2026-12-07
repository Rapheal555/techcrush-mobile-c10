import { MyInput } from "@/components/MyInput";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignIn(){
    
    return (
      <SafeAreaView>
        <ScrollView>
          <View>
            <MyInput title="First Name" placeholder="Enter name" />
            <MyInput title="Last Name" placeholder="Enter name" />
            <MyInput title="Email" placeholder="Enter email" />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
}