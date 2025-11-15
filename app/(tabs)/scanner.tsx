import React, { useState } from "react";
import {
  ImageBackground,
  View,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StyleSheet,
  Modal,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { FontAwesome5 } from "@expo/vector-icons";

export default function PlantScanner() {
  // 🧠 États pour stocker les données et gérer l’affichage
  const [image, setImage] = useState(null); // image sélectionnée
  const [loading, setLoading] = useState(false); // indicateur de chargement
  const [result, setResult] = useState(null); // résultat API complet
  const [modalVisible, setModalVisible] = useState(false); // affichage du modal de résultat

  // 🔑 Clé API de plant.id (utilise ta clé personnelle)
  const API_KEY = "JK6pRGdCkSJaZl9mOQW9NUyZ2cpWyuBw5rZZn7TyUwCIqG7rr0";

  // 📸 Fonction pour choisir une image (caméra ou galerie)
  const pickImage = async (fromCamera = false) => {
    let resultImg;

    if (fromCamera) {
      // Ouvre la caméra
      resultImg = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
        base64: true,
      });
    } else {
      // Ouvre la galerie
      resultImg = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
        base64: true,
      });
    }

    if (!resultImg.canceled) {
      const base64Img = resultImg.assets[0].base64;
      setImage(resultImg.assets[0].uri);
      sendToAPI(base64Img); // envoie vers l’API pour analyse
    }
  };

  // 🚀 Envoi de l’image vers l’API Plant.id
  const sendToAPI = async ( base64Image) => {
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post(
        "https://plant.id/api/v3/identification",
        {
          images: [`data:image/jpg;base64,${base64Image}`],
          latitude: 49.207,
          longitude: 16.608,
          similar_images: true,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "Api-Key": API_KEY,
          },
        }
      );

      // ✅ Données complètes de l’API
      const data = response.data;

      // Enregistre les données dans le state
      setResult({
        status: data.status,
        model_version: data.model_version,
        access_token: data.access_token,
        isPlant: data.result?.is_plant?.binary,
        probability: data.result?.is_plant?.probability,
        suggestion:
          data.result?.classification?.suggestions?.[0]?.name ||
          data.suggestions?.[0]?.plant_name ||
          "Inconnue",
        confidence:
          data.suggestions?.[0]?.probability ||
          data.result?.is_plant?.probability ||
          0,
        image_url: data.request?.images?.[0],
        timing: data.timing,
      });

      setModalVisible(true);
    } catch (error) {
      console.log("Erreur API:", error.response?.data || error.message);
      Alert.alert("Erreur", "Impossible de contacter le service Plant.ID");
    } finally {
      setLoading(false);
    }
  };

  return (
   
       
      <ImageBackground source={require("../../assets/images/back3.jpg")} blurRadius={18     } style={styles.backgroundImage}>
 
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Plant Identifier 🌿</Text>
        <Text style={styles.subtitle}>capturer une  plante pour l’identifier</Text>
      </View>

      {/* ZONE DE SCAN */}
      <View style={styles.scanFrame}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text style={styles.scanHint}>Place la plante dans le cadre</Text>
        )}
        <View style={styles.gridOverlay} />
      </View>

      {/* BOUTONS */}
      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.galleryBtn} onPress={() => pickImage(false)}>
          <Text style={styles.btnText}>
            <FontAwesome5 name="images" size={18} /> Galerie</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cameraBtn} onPress={() => pickImage(true)}>
          <Text style={styles.btnText}>
              <FontAwesome5
              name="camera"
              size={18}
              
            />
           {""} Caméra</Text>
        </TouchableOpacity>
      </View>

      {/* LOADING */}
      {loading && (
        <ActivityIndicator size="large" color="#3bf060" style={{ marginTop: 20 }} />
      )}

      {/* MODAL DU RÉSULTAT */}
      <Modal visible={modalVisible} presentationStyle="pageSheet" animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Image source={{ uri: image }} style={styles.modalImage} />

            {/* Informations sur la plante */}
            <Text style={styles.modalTitle}> {result?.isPlant
                ? result?.suggestion 
                : "⚠️ Ce n’est probablement pas une plante."}</Text>

            <Text style={styles.modalSub}>
              Confiance : {(result?.confidence * 100).toFixed(1)}%
            </Text>

            <Text style={styles.modalDesc}>
              {result?.isPlant
                ? "✅ C’est bien une plante !"
                : "⚠️ Ce n’est probablement pas une plante."}
            </Text>

            {/* Autres informations techniques */}
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                🔬 Modèle IA : {result?.model_version}
              </Text>
              <Text style={styles.infoText}>
                ⏱ Temps total :{" "}
                {(
                  (result?. timing?.completed - result?.timing?.created) *
                  1000
                ).toFixed(0)}{" "}
                ms
              </Text>
              <Text style={styles.infoText}>
                🌍 Coordonnées : 49.207, 16.608
              </Text>
              <Text style={styles.infoText}>
                🪪 Token : {result?.access_token}
              </Text>
            </View>

            <TouchableOpacity style={styles.saveBtn}>
              <Text style={styles.saveText}>+ Ajouter à mes plantes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.closeBtn}
            >
              <Text style={styles.closeText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      </ImageBackground>
   
  );
}

// 🎨 Styles
const green = "#3bf060";

const styles = StyleSheet.create({
  header: { alignItems: "center", marginTop: 20 },
  title: { fontSize: 26, fontWeight: "700", marginTop:25, color: green },
  subtitle: { fontSize: 14, color: "#aaffaa ", marginBottom: 10 , marginTop: 10},

  scanFrame: {
    width: "85%",
    height: "48%",
    alignSelf: "center",
    borderWidth: 3,
    borderColor: green,
    borderRadius: 18,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  scanHint: { color: "#89ff89", fontSize: 15 },
  gridOverlay: {
    position: "absolute",
    width: "80%",
    height: "80%",
    borderWidth: 2,
    borderRadius: 10,
    borderColor: "rgba(255,255,255,0.3)",
  },
  image: { width: "100%", height: "100%" },

  btnRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  galleryBtn: {
    backgroundColor: "rgba(0,255,70,0.2)",
    padding: 15,
    borderRadius: 50,
    width: "40%",
    alignItems: "center",
    borderColor: green,
    borderWidth: 1,
  },
  cameraBtn: {
    backgroundColor: green,
    padding: 15,
    borderRadius: 50,
    width: "40%",
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "600" },

  // --- MODAL ---
  modalContainer: {
    flex: 1,
    backgroundColor: "#EDF7EE",
    justifyContent: "center",
    alignItems: "center",
  },
  backgroundImage: { width: "100%", height: "100%" },
  modalBox: {
    width: "85%",
   
    
    borderColor: green,
    
    padding: 20,
    alignItems: "center",
  },
  modalImage: { width: 120, height: 120, borderRadius: 15 },
  modalTitle: { fontSize: 20, fontWeight: "800", color: green, marginTop: 10 },
  modalSub: { fontSize: 15, color: "black", marginVertical: 4 },
  modalDesc: { color: "#black", textAlign: "center", marginVertical: 10, fontSize: 13 },

  infoBox: {
    width: "100%",
    marginTop: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 10,
    padding: 10,
  },
  infoText: {
    color: "black",
    fontSize: 12,
    marginBottom: 4,
  },

  saveBtn: {
    width: "90%",
    backgroundColor: green,
    padding: 12,
    borderRadius: 10,
    marginVertical: 10,
  },
  saveText: { fontWeight: "bold", textAlign: "center" },
  closeBtn: { marginTop: 10 },
  closeText: { color: "black" },
});
 