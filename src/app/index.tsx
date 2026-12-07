import { myStyles } from "@/styles/main";
import { Image, ScrollView, Text, View, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Card } from "@/components/Card";
import { MyButton } from "@/components/MyButton";
import { MyInput } from "@/components/MyInput";
import {useRouter} from 'expo-router'


export default function HomeScreen() {

  const router = useRouter();

  const handleCard = () => {
    alert("card pressed");
  };

 const handleSignIn = ()=>{
  router.push('/signin')
 }

  return (
    <SafeAreaView>
      <ScrollView>
        <ScrollView style={{ maxHeight: 300 }} horizontal>
          <Card onPress={handleCard}>
            <Text> Goodbye </Text>
            <Text>Goodbye</Text>
            <Text> Goodbye </Text>
          </Card>

          <MyButton onPress={handleSignIn} title="Signin" />

          <Card>
            <Text> Goodbye </Text>
          </Card>
          <MyButton title="login" />
          <Card>
            <Text> Goodbye </Text>
          </Card>
          <Card>
            <Text> Goodbye </Text>
          </Card>
          <ScrollView>
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                source={require("@/assets/images/tutorial-web.png")}
                style={myStyles.imag}
              />

              <Card>
                <Text> Goodbye </Text>
                <Text> Goodbye </Text>
              </Card>
              <Image
                source={{
                  uri: "https://media.istockphoto.com/id/1457433817/photo/group-of-healthy-food-for-flexitarian-diet.jpg?s=612x612&w=0&k=20&c=v48RE0ZNWpMZOlSp13KdF1yFDmidorO2pZTu2Idmd3M=",
                }}
                style={myStyles.imag}
              />
            </View>
          </ScrollView>
        </ScrollView>

        <View>
          <MyInput title="First Name" placeholder="Enter name" />
          <MyInput title="Last Name" placeholder="Enter name" />
          <MyInput title="Email" placeholder="Enter email" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
