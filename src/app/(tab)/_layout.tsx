import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs  screenOptions={{title:'Techcrush',tabBarStyle:{ borderRadius:50,  margin:30, backgroundColor:''},  }}>
      <Tabs.Screen
        options={{
          
         headerShown:false,
          title: "Dashboard",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
           
              name={focused ? "home" : "home-outline"}
              size={size}
              color={color}
            />
          ),
        }}
        name="home"
      ></Tabs.Screen>
      <Tabs.Screen
        options={{
          headerShown: false,
          title: "Profile",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={size}
              color={color}
            />
          ),
        }}
        name="profile"
      ></Tabs.Screen>
      <Tabs.Screen
        options={{
          headerShown: false,
          title: "Settings",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={size}
              color={color}
            />
          ),
        }}
        name="settings"
      ></Tabs.Screen>
    </Tabs>
  );
}
