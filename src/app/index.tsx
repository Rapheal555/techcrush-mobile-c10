import { Text, View, Image, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {

  return (
    <SafeAreaView>
      <ScrollView>
        <View style={myStyles.card}>
          <Text style={myStyles.text}> Welcome </Text>
        </View>
        <View style={myStyles.card}>
          <Text style={myStyles.text}> Goodbye </Text>
        </View>
        <View style={myStyles.card}>
          <Text> Welcome </Text>
        </View>
        <View style={myStyles.card}>
          <Text> Goodbye </Text>
        </View>
        <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
          <Image
            source={require("@/assets/images/tutorial-web.png")}
            style={myStyles.imag}
          />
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



const myStyles = StyleSheet.create({
  imag: { width: 300, height: 300, marginBottom:20, borderRadius:20 },
  card: { padding: 20, backgroundColor: "green", margin: 20, borderRadius: 10 },
  text: {color:'white'}
});