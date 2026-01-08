// src/screens/EditProfileScreen.js
import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { UserContext } from "../context/UserContext";
import { getFirestore, doc, updateDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";

export default function EditProfileScreen({ navigation }) {
  const { user, setUser } = useContext(UserContext);
  const auth = getAuth();
  const db = getFirestore();

  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [loading, setLoading] = useState(false);

  // 🔄 Sauvegarder le profil
  const handleSave = async () => {
    if (!firstName.trim() || !lastName.trim()) {
      Alert.alert("Erreur", "Le prénom et le nom sont obligatoires");
      return;
    }

    try {
      setLoading(true);
      const userRef = doc(db, "users", auth.currentUser.uid);

      await updateDoc(userRef, {
        firstName,
        lastName,
        bio,
      });

      // 🔄 Mettre à jour le contexte
      setUser({
        ...user,
        firstName,
        lastName,
        bio,
      });

      Alert.alert("Succès", "Profil mis à jour !");
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert("Erreur", "Impossible de mettre à jour le profil");
    } finally {
      setLoading(false);
    }
  };

  // 🅰️ Générer les initiales
  const initials = `${firstName[0] || ""}${lastName[0] || ""}`.toUpperCase();

  return (
    <View style={styles.container}>
      {/* Initiales */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>

      {/* Prénom */}
      <Text style={styles.label}>Prénom</Text>
      <TextInput
        style={styles.input}
        value={firstName}
        onChangeText={setFirstName}
        placeholder="Ton prénom"
        placeholderTextColor="#555"
      />

      {/* Nom */}
      <Text style={styles.label}>Nom</Text>
      <TextInput
        style={styles.input}
        value={lastName}
        onChangeText={setLastName}
        placeholder="Ton nom"
        placeholderTextColor="#555"
      />

      {/* Bio */}
      <Text style={styles.label}>Bio</Text>
      <TextInput
        style={[styles.input, styles.bio]}
        value={bio}
        onChangeText={setBio}
        placeholder="Une petite bio..."
        placeholderTextColor="#555"
        multiline
      />

      {/* Bouton Save */}
      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        disabled={loading}
      >
        <Text style={styles.saveText}>{loading ? "Saving..." : "Save"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#6D28D9",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 30,
  },
  avatarText: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "700",
  },
  label: {
    color: "#aaa",
    marginBottom: 6,
    marginTop: 16,
  },
  input: {
    backgroundColor: "#111",
    borderRadius: 10,
    padding: 14,
    color: "#fff",
  },
  bio: {
    height: 90,
    textAlignVertical: "top",
  },
  saveButton: {
    backgroundColor: "#6D28D9",
    padding: 16,
    borderRadius: 14,
    marginTop: 30,
  },
  saveText: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
    fontSize: 16,
  },
});
