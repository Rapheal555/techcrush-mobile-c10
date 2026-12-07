import { Text, View, TextInput } from "react-native";

interface MyInputProps {
  title: string;
  placeholder?:string;
  
}

export const MyInput = ({ title, placeholder }: MyInputProps) => {
  return (
    <View style={{ margin: 10, padding: 20, borderColor: "blue" }}>
      <Text>{title}</Text>
      <TextInput
        secureTextEntry={false}
        keyboardType="number-pad"
        placeholder={placeholder}
        placeholderTextColor={"red"}
        style={{
          borderBlockColor: "green",
          borderWidth: 2,
          minHeight: 30,
          padding: 15,
          borderRadius: 15,
        }}
      />
    </View>
  );
};