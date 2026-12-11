import {  Stack } from 'expo-router';


// import * as SplashScreen from 'expo-splash-screen';
// SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
 
  return (
    <Stack>
      <Stack.Screen options={{ headerShown:false,}} name='(tab)'></Stack.Screen>
      <Stack.Screen options={{ headerShown:false,}} name='index'></Stack.Screen>
      <Stack.Screen options={{title:'Sign In', headerShown:true,}} name='signin'></Stack.Screen>
    </Stack>
  );
}
