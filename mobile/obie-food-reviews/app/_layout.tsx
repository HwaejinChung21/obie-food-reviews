import React, { useState, useEffect } from "react";
import { Stack, Redirect, useSegments } from "expo-router";
import { supabase } from "@/lib/supabase.client";
import { View, ActivityIndicator, StatusBar } from "react-native";
import "./global.css"

/**
 * Root layout that manages authentication state and routing.
 * Signed-out users on an app screen are sent to login; signed-in users on an auth
 * screen are sent to the feed. Any other route renders as requested, so reloads and
 * direct links keep their page. reset-password (Change Password) and update-password
 * (password reset email link) are allowed while signed in.
 */
export default function RootLayout() {
  const [checked, setChecked] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const segments = useSegments();

  useEffect(() => {
    // Check session once
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setHasSession(true);
      } else {
        setHasSession(false);
      }

      setChecked(true);
    });

    // Listen for changes
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setHasSession(true);
      } else {
        setHasSession(false);
      }
      setChecked(true);

    });

    return () => data.subscription.unsubscribe();
  }, []);

  if (!checked) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const inAuthGroup = segments[0] === "(auth)";
  const authScreen = segments[1] as string | undefined;
  const allowedWhileSignedIn = authScreen === "reset-password" || authScreen === "update-password";

  return (
      <>
        <StatusBar barStyle="dark-content" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(app)" />
        </Stack>

        {!hasSession && !inAuthGroup && <Redirect href="/(auth)/login" />}
        {hasSession && inAuthGroup && !allowedWhileSignedIn && <Redirect href="/(app)/(tabs)/feed" />}
      </>
  );
}