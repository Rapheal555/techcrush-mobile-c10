import { MyInput } from "@/components/MyInput";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { MyButton } from "@/components/MyButton";
import {useState} from 'react'
import {useUser} from '@/store/userStore'

export default function SignIn(){
  // const [email, setEmail] = useState('');
  // const [firstName, setFirstName] = useState('')
  // const [lastName, setLastName] = useState('')



  const {email, firstName, lastName, updateEmail, updateFirstName, updateLastName} = useUser((state) => state);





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
              onChangeText={(text: string) => updateFirstName(text)}
              title="First Name"
              placeholder="Enter name"
            />
            <MyInput
              value={lastName}
              onChangeText={(text: string) => updateLastName(text)}
              title="Last Name"
              placeholder="Enter name"
            />
            <MyInput
              keyboardType="email-address"
              value={email}
              onChangeText={(text: string) => updateEmail(text)}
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