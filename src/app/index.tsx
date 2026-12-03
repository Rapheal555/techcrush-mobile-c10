import { Text, View, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { myStyles } from "@/styles/main";

import {Card} from  '@/components/Card'
import { MyButton } from "@/components/MyButton";

export default function HomeScreen() {

  const handleCard = ()=>{
    alert('card pressed')
  }

  return (
    <SafeAreaView>
      <ScrollView>
        <Card onPress={handleCard}>
          <Text> Goodbye </Text>
        </Card>
        <MyButton title="register" />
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
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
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
    </SafeAreaView>
  );
}



