import { View, Text, Image, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign, FontAwesome, FontAwesome5 } from "@expo/vector-icons"; // pour les icônes Google et Apple
import { useSocialAuth } from "@/hooks/UsesocialAuth";

const Index = () => {

 const {handleSocialAuth , isLoading,} = useSocialAuth();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          style={styles.image}
          source={require("../../assets/images/rice.png")}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>Développons ensemble un avenir plus vert</Text>
        <Text style={styles.subtitle}>
          Notre plateforme connecte les agriculteurs, les consommateurs 
          .
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        {isLoading ? (
          <View style={[styles.button,styles.googleButton]}>
               <ActivityIndicator size="small" color="#fff" />
          </View>
        
          
        ):(
           <TouchableOpacity
            onPress={() => handleSocialAuth("oauth_google")}
            style={[styles.button, styles.googleButton]}
             disabled={isLoading}>
          <AntDesign name="google" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.buttonText}>Continuer avec Google</Text>
        </TouchableOpacity>

        )}
        
       
        {isLoading ? (
           <View style={[styles.button, styles.appleButton]}>
               <ActivityIndicator size="small" color="#fff" />
          </View>
        ) : (
           <TouchableOpacity 
           onPress={() => handleSocialAuth("oauth_apple")} 
           style={[styles.button, styles.appleButton]} disabled={isLoading}>
          <AntDesign name="apple" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.buttonText}>Continuer avec Apple</Text>
        </TouchableOpacity>
        )}
       
        {isLoading ? (
           <View style={[styles.button, styles.appleButton]}>
               <ActivityIndicator size="small" color="#fff" />
          </View>
        ) : (
           <TouchableOpacity 
           onPress={() => handleSocialAuth("oauth_tiktok")} 
           style={[styles.button, styles.appleButton]} disabled={isLoading}>
          <FontAwesome5 name="tiktok" size={22} color="#fff" style={styles.icon} />
          <Text style={styles.buttonText}>Continuer avec Tiktok</Text>
        </TouchableOpacity>
        )}
       
      </View>

      {/* Lien vers l'écran d'auth */}
   
        <View style={styles.signupButton}>
          <Text >Powerd by </Text>
          <Text style={styles.signupText} >Munie Group</Text>
        </View>
    
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6F4EA",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logoContainer: {
    marginBottom: 20,
  },
  image: {
    height: 340,
    width: 380,
    resizeMode: "contain",
  },
  textContainer: {
    alignItems: "center",
    marginVertical: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2E7D32",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 20,
    color: "#333",
  },
  buttonContainer: {
    width: "100%",
    marginTop: 12,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    marginVertical: 8,
  },
  googleButton: {
    backgroundColor: "#34A853",
  },
  appleButton: {
    backgroundColor: "#000000",
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
  },
  signupButton: {
    flexDirection: "row",
    marginTop: 20,
    paddingVertical: 12,
    
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  signupText: {
    color: "#2E7D32",
    fontSize: 17,
    fontWeight: "600",
  },
});
