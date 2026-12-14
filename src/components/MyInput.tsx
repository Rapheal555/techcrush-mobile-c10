import { KeyboardTypeOptions, Text, TextInput, View } from "react-native";


interface MyInputProps {
  title: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (t: string) => void;
  keyboardType?: KeyboardTypeOptions;
}

export const MyInput = ({
  title,
  placeholder,
  onChangeText,
  value,
  keyboardType,
}: MyInputProps) => {
  return (
    <View style={{ margin: 10, padding: 20, borderColor: "blue" }}>
      <Text>{title}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={false}
        keyboardType={keyboardType}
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
