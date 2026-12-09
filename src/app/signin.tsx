import { MyInput } from "@/components/MyInput";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { MyButton } from "@/components/MyButton";

export default function SignIn(){
    const router = useRouter();

    const handleSignIn = () => {
      router.push("/(tab)/home");
    };
    return (
      <SafeAreaView>
        <ScrollView>
          <View>
            <MyInput title="First Name" placeholder="Enter name" />
            <MyInput title="Last Name" placeholder="Enter name" />
            <MyInput title="Email" placeholder="Enter email" />
            <MyButton onPress={handleSignIn} title="Login" />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
}