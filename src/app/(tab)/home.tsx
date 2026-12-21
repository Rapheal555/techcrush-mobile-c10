import { Card } from "@/components/Card";
import { MyButton } from "@/components/MyButton";
import { MyInput } from "@/components/MyInput";
import { useUser } from "@/store/userStore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [savedTitle, setSavedTitle] = useState("");
  const [savedBody, setSavedBody] = useState("");

  const { email, firstName } = useUser((state) => state);

useEffect(() => { 
  getData();
}, []);

const getData = async () => {
  const t = await AsyncStorage.getItem("title");
  const b = await AsyncStorage.getItem("body");
  setSavedTitle(t || "");
  setSavedBody(b || "");
};

  const handleSave = async () => {
    await AsyncStorage.setItem("title", title);
    await AsyncStorage.setItem("body", body);
    // alert("Item saved");
    getData();
    setBody('')
    setTitle('')
  };

  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <Text style={{ fontSize: 24 }}>Welcome to Home page {firstName}</Text>
          <Text style={{ fontSize: 24 }}>Your email is: {email}</Text>
        </View>
        <View>
          <MyInput
            value={title}
            onChangeText={(text: string) => setTitle(text)}
            title="Title"
            placeholder="Enter title..."
          />
          <MyInput
            value={body}
            onChangeText={(text: string) => setBody(text)}
            title="Body"
            placeholder="Enter body..."
          />
          <MyButton onPress={handleSave} title="Save" />
        </View>

        <View>
          <Card>
            <Text>Title:  {savedTitle} </Text>
            <Text>Body: {savedBody} </Text>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
