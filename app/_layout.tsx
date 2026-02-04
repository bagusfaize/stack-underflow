import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import '../global.css';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen
          name="index"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="auth/index"
          options={{
            headerShown: false,
            animation: 'fade',
          }}
        />

        <Stack.Screen
          name="question/index"
          options={{
            title: 'Questions',
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="question/form"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="question/detail/[id]"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}