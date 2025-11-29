import { View, Text, Image, StyleSheet, Animated, Easing } from "react-native";
import React, { useEffect, useRef } from "react";
import { useAuth } from "@clerk/clerk-expo";
import { Redirect } from "expo-router";

export default function Index() {
  const { isSignedIn } = useAuth();

  // 🎬 Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;   // Opacité
  const scaleAnim = useRef(new Animated.Value(0.85)).current; // Zoom léger

  useEffect(() => {
    if (isSignedIn === undefined) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.out(Easing.exp),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isSignedIn]);

  // ⏳ Splash pendant chargement Clerk
  if (isSignedIn === undefined) {
    return (
      <View style={styles.container}>
        <Animated.Image
          resizeMode="contain"
          source={require("../../assets/images/splash.png")}
          style={[
            styles.logo,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        />

        <Animated.Text
          style={{
            opacity: fadeAnim,
            marginTop: 10,
            fontSize: 16,
            color: "#555",
            fontWeight: "bold",
          }}
        >
          veuillez patienter...
        </Animated.Text>

        <View style={styles.footer}>
          <Text style={styles.powered}>Powered by</Text>
          <Text style={styles.brand}>MunieGroup</Text>
        </View>
      </View>
    );
  }

  // 🔒 Pas connecté → signup
  if (!isSignedIn) return <Redirect href="/(auth)/signup" />;

  // ✅ Connecté → tabs
  return <Redirect href="/(tabs)" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 50,
  },

  logo: {
    width: 300,
    height: 250,
    marginBottom: 25,
    borderRadius: 10,
  },

  footer: {
    position: "absolute",
    bottom: 40,
    alignItems: "center",
  },

  powered: {
    fontSize: 14,
    color: "#555",
  },

  brand: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#34A853",
    marginTop: 2,
  },
});
