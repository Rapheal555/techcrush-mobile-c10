import { MyInput } from "@/components/MyInput";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { MyButton } from "@/components/MyButton";
import {useState} from 'react'

export default function SignIn(){
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

    const router = useRouter();

    const handleSignIn = () => {
      router.push("/(tab)/home");
    };
    const handleGoBack = () => {
      router.back();
    };


    return (
      <SafeAreaView>
        <ScrollView>
          <View>
            <MyInput
              value={firstName}
              onChangeText={(text: string) => setFirstName(text)}
              title="First Name"
              placeholder="Enter name"
            />
            <MyInput
              value={lastName}
              onChangeText={(text: string) => setLastName(text)}
              title="Last Name"
              placeholder="Enter name"
            />
            <MyInput
              keyboardType="email-address"
              value={email}
              onChangeText={(text: string) => setEmail(text)}
              title="Email"
              placeholder="Enter email"
            />
            <MyButton onPress={handleSignIn} title="Login" />
            <MyButton onPress={handleGoBack} title="Go Back" />
            <Text style={{ fontSize: 30 }}>First Name: {firstName}</Text>
            <Text style={{ fontSize: 30 }}>Last Name: {lastName}</Text>
            <Text style={{ fontSize: 30 }}>Email: {email}</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
}