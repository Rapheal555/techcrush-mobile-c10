import { Stack } from "expo-router";
import {
  SQLiteProvider,
  type SQLiteDatabase,
} from "expo-sqlite";

// import * as SplashScreen from 'expo-splash-screen';
// SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="test.db" onInit={migrateDbIfNeeded}>
      <Stack>
        <Stack.Screen
          options={{ headerShown: false }}
          name="(tab)"
        ></Stack.Screen>
        <Stack.Screen
          options={{ headerShown: false }}
          name="index"
        ></Stack.Screen>
        <Stack.Screen
          options={{ title: "Sign In", headerShown: true }}
          name="signin"
        ></Stack.Screen>
      </Stack>
    </SQLiteProvider>
  );
}



async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const DATABASE_VERSION = 1;
  const result = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version",
  );
  let currentDbVersion = result?.user_version ?? 0;
  if (currentDbVersion >= DATABASE_VERSION) {
    return;
  }
  if (currentDbVersion === 0) {
    await db.execAsync(`
PRAGMA journal_mode = 'wal';
CREATE TABLE notes (id INTEGER PRIMARY KEY NOT NULL, title TEXT NOT NULL, body TEXT  );
`);
    
    currentDbVersion = 1;
  }
  // if (currentDbVersion === 1) {
    
  // }
  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}