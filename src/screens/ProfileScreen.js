
import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { UserContext } from "../context/UserContext";
import Header from "../components/Header";
import { getFirestore, collection, query, where, getDocs } from "firebase/firestore";
import { firebaseApp } from "../services/firebase";

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useContext(UserContext);
  const db = getFirestore(firebaseApp);

  const [userShots, setUserShots] = useState([]);

  useEffect(() => {
    if (!user) return;

    const fetchShots = async () => {
      const q = query(collection(db, "Shoots"), where("userId", "==", user.uid));
      const snap = await getDocs(q);

      const shots = snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .sort((a, b) => new Date(b.challengeDate) - new Date(a.challengeDate));

      setUserShots(shots);
    };

    fetchShots();
  }, [user]);

  const initials = () =>
    `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase();

  const handleLogout = () => {
    Alert.alert("Déconnexion", "Quitter OneShot ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Se déconnecter",
        style: "destructive",
        onPress: async () => {
          await logout();
          navigation.replace("Login");
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Header title="Profil" />

      {/* AVATAR + NOM */}
      <View style={styles.header}>
        <LinearGradient
          colors={["#6D28D9", "#A78BFA"]}
          style={styles.avatarGlow}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials()}</Text>
          </View>
        </LinearGradient>

        <Text style={styles.name}>
          {user.firstName} {user.lastName}
        </Text>

        <Text style={styles.bio}>
          {user.bio || "Capture one moment. One shot. 📸"}
        </Text>
      </View>

      {/* STATS */}
      <View style={styles.statsRow}>
        <Stat value={userShots.length} label="Shots" />
        <Stat value={user.followers || 0} label="Followers" />
        <Stat value={user.following || 0} label="Following" />
      </View>

      {/* ACTIONS */}
      <View style={styles.actions}>
        
        <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => navigation.navigate("EditProfile")}
>
             <Text style={styles.primaryText}>Edit profile</Text>
        </TouchableOpacity>


        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </View>

      {/* SHOTS */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>My Shots</Text>
      </View>

      {userShots.length === 0 ? (
        <Text style={styles.noPosts}>No shots yet 📷</Text>
      ) : (
        <FlatList
          data={userShots}
          keyExtractor={item => item.id}
          numColumns={3}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.gridItem}
              onPress={() =>
                navigation.navigate("ShotDetail", { shotId: item.id })
              }
            >
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.gridImage}
              />
              <View style={styles.dateBadge}>
                <Text style={styles.dateText}>{item.challengeDate}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </ScrollView>
  );
}

/* STAT COMPONENT */
const Stat = ({ value, label }) => (
  <View style={styles.statCard}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B0B0F" },

  header: { alignItems: "center", marginTop: 20 },

  avatarGlow: {
    padding: 4,
    borderRadius: 80,
    marginBottom: 14,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "800",
  },

  name: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 6,
  },

  bio: {
    color: "#9CA3AF",
    fontSize: 14,
    textAlign: "center",
    marginTop: 6,
    paddingHorizontal: 30,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 28,
  },

  statCard: {
    backgroundColor: "#15151C",
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 16,
    alignItems: "center",
    minWidth: 90,
  },

  statValue: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  statLabel: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 2,
  },

  actions: {
    alignItems: "center",
    marginBottom: 30,
  },

  primaryBtn: {
    backgroundColor: "#6D28D9",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 14,
    marginBottom: 10,
  },

  primaryText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  logoutText: {
    color: "#6B7280",
    fontSize: 13,
  },

  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  noPosts: {
    textAlign: "center",
    color: "#6B7280",
    marginVertical: 30,
  },

  gridItem: {
    width: "33.33%",
    aspectRatio: 1,
    padding: 4,
  },

  gridImage: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
  },

  dateBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },

  dateText: {
    color: "#fff",
    fontSize: 10,
  },
});
