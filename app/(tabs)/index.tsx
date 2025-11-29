import { useNotifications } from "@/hooks/useNotifications";
import { useUserSync } from "@/hooks/useUserSync";
import { useAuth, useClerk } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import signoutButton from "@/components/signoutButton";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



const Api_KEY = "api_live_k9k4n9aEmTXz2FR0cFfryAJxwyRBCH4zJnQwkOIQ7afuzTH92IU001IJD3";

export default function HomeScreen() {

  const { isSignedIn } = useAuth();

  const router = useRouter();

  const { notifications ,error, refetch,  } = useNotifications(); 





   
  
 







 const {signOut } = useClerk()

   const handleLogout = () => {
  Alert.alert(
    "Déconnexion",
    "Voulez-vous vraiment vous déconnecter ?",
    [
      {
        text: "Annuler",
        style: "cancel",
      },
      {
        text: "Déconnexion",
        onPress: async () => {
          try {
            await signOut();         // Déconnexion Clerk
            router.replace("/(auth)"); // Redirection immédiate
          } catch (error) {
            console.log("Erreur logout :", error);
          }
        },
      },
    ],
    { cancelable: true }
  );
};



  const [news, setNews] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [agriPrices, setAgriPrices] = useState([]);
  const [loadingPrices, setLoadingPrices] = useState(true);

  const categories = [
    { id: 1, title: "Légumes", icon: "🥕" },
    { id: 2, title: "Fruits", icon: "🍎" },
    { id: 3, title: "Céréales", icon: "🌾" },
    { id: 4, title: "Viande", icon: "🥩" },
    { id: 5, title: "Laitiers", icon: "🥛" },
  ];

  useEffect(() => {
    fetchNews();
    fetchAgriPrices();
  }, []);

  const fetchNews = async (pageNumber = 1) => {
    if (pageNumber === 1) setLoadingNews(true);
    else setLoadingMore(true);

    try {
      const url = `https://api.apitube.io/v1/news/everything?title=agriculture&language.code=fr&per_page=10&page=${pageNumber}`;
      const res = await fetch(url, {
        headers: {
          "X-API-Key": Api_KEY,
          Accept: "application/json",
        },
      });
      const json = await res.json();
      
      const items =
        json?.data ||
        json?.results ||
        json?.articles ||
        json?.items ||
        (json?.news && Array.isArray(json.news) ? json.news : null);

      if (Array.isArray(items) && items.length > 0) {
        const normalized = items.map((it) => ({
          title: it.title || it.headline || "Titre indisponible",
          image:
            it.image ||
            it.thumbnail ||
            (it.media && it.media[0] && it.media[0].url) ||
            null,
          id: it.id || it.url || Math.random().toString(36).slice(2, 9),
        }));
        setNews((prev) =>
          pageNumber === 1 ? normalized : [...prev, ...normalized] 
        );
        setHasMore(items.length >= 10);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      console.warn("Erreur APITube :", err);
    } finally {
      setLoadingNews(false);
      setLoadingMore(false);
    }
  };

  const fetchAgriPrices = async () => {
    setLoadingPrices(true);
    try {
      const mockData = [
        { commodity: "Indice global alimentaire (FFPI)", unit: "points", price: 128.8 },
        { commodity: "Céréales", unit: "points", price: 105.0 },
        { commodity: "Huiles et graisses", unit: "points", price: 167.9 },
      ];
      setAgriPrices(mockData);
    } catch (err) {
      console.warn("Erreur récupération prix agricoles :", err);
      setAgriPrices([]);
    } finally {
      setLoadingPrices(false);
    }
  };

  const handleNextPage = () => {
    if (hasMore && !loadingMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchNews(nextPage);
    }
  };

   useUserSync();


  const renderNews = ({ item }) => (
    <View style={styles.newsCard}>
      <Image
        source={{ uri: item.image || " https://fr.freepik.com/images-ia-gratuites/homme-africain-recolte-legumes_186561008.htm#fromView=search&page=1&position=16&uuid=3a59a8e4-5164-4d3d-a438-cc77f5ea2164&query=agriculture+farm" }}
        style={styles.newsImage}
      />
      <View style={{ padding: 10 }}>
        <Text style={styles.newsTitle}>{item.title?.slice(0, 80)+"..."}</Text>
        <Text style={styles.newsTitle}>{item.published_at}</Text>
        <TouchableOpacity >
          <Text style={styles.  newsMore}>Lire la suite</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderPrice = ({  item }) => (
    <View style={styles.priceCard}>
      <Text style={styles.priceCommodity}>{item.commodity}</Text>
      <Text style={styles.priceValue}>
        {item.price} {item.unit}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6FFF6" }}>
      <StatusBar style="dark"/> 
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16 }}>
        {/* --- Header --- */}
        <View style={styles.header}>
          <Text style={styles.locationText}>
             <TouchableOpacity onPress={() => router.push("/publish")}>
        <Ionicons name="notifications" size={24} color="green" />
{notifications?.length > 0 && (

   <View
          style={{
            position: "absolute",
            top: -12,
            right: -8,
            backgroundColor: "red",
            borderRadius: 50,
            minWidth: 18,
            height: 18,
            paddingHorizontal: 4,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          
           <Text
            style={{
              color: "white",
              fontSize: 12,
              fontWeight: "bold",
            }}
          >
            {notifications?.length}
          </Text>

        </View>
  
)}
     




      </TouchableOpacity>
           

          </Text>
           <TouchableOpacity
            onPress={() => handleLogout()}
           style={styles.iconRound}>
            <Text style={{ fontSize: 18 }}> <Ionicons name="power-sharp" size={24} color="green" /></Text>
          </TouchableOpacity>

        </View>
  


        {/* --- Catégories --- */}
        <View style={{ marginTop: 12 }}>
          <Text style={styles.sectionTitle}>Catégories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((cat) => (
              <View key={cat.id} style={styles.catItem}>
                <Text style={{ fontSize: 22 }}>{cat.icon}</Text>
                <Text style={styles.catText}>{cat.title}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* --- Bannière promo --- */}
        <View style={styles.banner}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/3097/3097144.png",
              }}
              style={{ width: 56, height: 56, marginRight: 12 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.bannerTitle}>Pour mieux capturer vos cultures</Text>
              <Text style={styles.bannerSub}>
                 nous vous proposons de prendre des photos de vos cultures .
              </Text>
            </View>
          </View>
         
        </View>
        {/* --- Actualités --- */}
        <View style={{ marginTop: 18 }}>
          <View style={styles.rowHeader}>
            <Text style={styles.sectionTitle}>Actualités agricoles</Text>
            <TouchableOpacity onPress={() => fetchNews(1)}>
              <Text style={styles.viewAll}>Actualiser</Text>
            </TouchableOpacity>
          </View>

          {loadingNews ? (
            <ActivityIndicator size="small" color="#2E7D32" />
          ) : (
            <FlatList
              data={news}
              renderItem={renderNews}
              keyExtractor={(item) => item.id?.toString()}
              scrollEnabled={false}
              
              ListFooterComponent={
                <>
                  {loadingMore && (
                    <ActivityIndicator
                      size="small"
                      color="#2E7D32"
                      style={{ marginVertical: 10 }}
                    />
                  )}

                  {hasMore ? (
                    <TouchableOpacity
                      style={styles.nextButton}
                      onPress={handleNextPage}
                      disabled={loadingMore}
                    >
                      <Text style={styles.nextButtonText}>
                        {loadingMore ? "Chargement..." : "voir plus ▶️"}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <Text style={styles.endText}>
                      Aucune autre actualité disponible
                    </Text>
                  )}
                </>
              }
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position:'fixed',
    top:0,
    zIndex: 1,
  },
  iconRound: {
    backgroundColor: "#E9F6EA",
    padding: 10,
    borderRadius: 12,
  },
  locationText: {
    backgroundColor: "#EDF7EE",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    color: "#224422 ",
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#163916" },
  viewAll: { color: "#2E7D32", fontWeight: "600" },
  catItem: {
    backgroundColor: "#F1FBF2",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E6F5E8",
    width: 90,
  },
  catText: { fontSize: 12, marginTop: 6, color: "#164A16 ", fontWeight: "600" },
  banner: {
    backgroundColor: "#E7F9E8",
    padding: 14,
    borderRadius: 14,
    marginTop: 14,
  },
  bannerTitle: { fontSize: 16, fontWeight: "800", color: "#0F5E14" },
  bannerSub: { color: "#2E6B2E", marginTop: 2 },
  bannerBtn: {
    backgroundColor: "#2E7D32 ",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginTop: 10,
  },
  bannerBtnText: { color: "#fff", fontWeight: "700" },
  rowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  newsCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginTop: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E8F4E8",
  },
  newsImage: { width: "100%", height: 140 },
  newsTitle: {
    fontWeight: "700",
    paddingTop: 8,
    paddingHorizontal: 10,
    paddingBottom: 12,
  },
  priceCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginRight: 10,
    width: 200,
    borderWidth: 1,
    borderColor: "#E8F4E8",
    alignItems: "center",
  },
  priceCommodity: { fontSize: 14, fontWeight: "600", color: "#164A16" },
  priceValue: { fontSize: 18, fontWeight: "800", color: "#0F5E14", marginTop: 6 },
  nextButton: {
    backgroundColor: "#2E7D32",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 14,
  },
  nextButtonText: { color: "#fff", fontWeight: "700" },
  endText: {
    textAlign: "center",
    marginTop: 8,
    color: "#555",
    fontStyle: "italic",
  },
});
