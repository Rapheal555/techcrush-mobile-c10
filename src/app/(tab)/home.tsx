import { Card } from "@/components/Card";
import { MyButton } from "@/components/MyButton";
import { MyInput } from "@/components/MyInput";
import { useUser } from "@/store/userStore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSQLiteContext } from "expo-sqlite";
import { useState, useEffect } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


interface Note{
  id: number;
  title: string;
  body: string;
}

export default function Home() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  
  const db = useSQLiteContext();

  const { email, firstName } = useUser((state) => state);

useEffect(() => { 
  getData();
}, []);

const getData = async () => {
  // const t = await AsyncStorage.getItem("title");
  // const b = await AsyncStorage.getItem("body");
  const result = await db.getAllAsync<Note>("SELECT * FROM notes");
 setNotes(result.reverse())
};

  const handleSave = async () => {
    // await AsyncStorage.setItem("title", title);
    // await AsyncStorage.setItem("body", body);

    await db.runAsync(
      "INSERT INTO notes (title, body) VALUES (?, ?)", title,  body
    );
    getData();
    setBody("");
    setTitle("");
  };

  const deleteNote = async (id:number)=>{
    // await AsyncStorage.removeItem('body')
    // await AsyncStorage.removeItem('title')
    await db.runAsync("DELETE FROM notes WHERE id = ?", [id]);
    getData();
    alert('Deleted successfuly')
  }

  return (
    <SafeAreaView>
      <View>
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

        <ScrollView>
          {notes?.map((note, index) => (
            <Card key={index}>
              <Text>Title: {note.title} </Text>
              <Text>Body: {note.body} </Text>
              <MyButton onPress={() => deleteNote(note.id)} title="Delete" />
            </Card>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
