// src/screens/FeedScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { getFirestore, collection, query, where, getDocs } from "firebase/firestore";
import { firebaseApp } from "../services/firebase";

export default function FeedScreen() {
  const db = getFirestore(firebaseApp);
  const [posts, setPosts] = useState([]);

  const todayStr = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, "Shoots"), where("challengeDate", "==", todayStr));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Trier par date/time si nécessaire
        setPosts(data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
      } catch (error) {
        console.log("Error fetching posts: ", error);
      }
    };
    fetchPosts();
  }, []);

  if (posts.length === 0) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={styles.noPosts}>No posts today 😢</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Today's Shots</Text>
      {posts.map((post, idx) => (
        <View key={idx} style={styles.postCard}>
          <View style={styles.postHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{post.userId.slice(0, 2).toUpperCase()}</Text>
            </View>
            <View>
              <Text style={styles.userName}>{post.userId}</Text>
              <Text style={styles.dateText}>{post.challengeDate}</Text>
            </View>
          </View>

          <Image
            source={{ uri: `data:image/jpeg;base64,${post.imageData}` }}
            style={styles.postImage}
          />

          <View style={styles.postActions}>
            <TouchableOpacity style={styles.actionBtn}>
              <Text style={styles.actionText}>❤️ {post.likes || 0}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <Text style={styles.actionText}>💬 {post.comments || 0}</Text>
            </TouchableOpacity>
          </View>

          {post.description && <Text style={styles.postDescription}>{post.description}</Text>}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F0F0F",
    padding: 15,
  },
  title: {
    color: "#A78BFA",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  noPosts: {
    color: "#888",
    fontSize: 16,
  },
  postCard: {
    backgroundColor: "#1F1F1F",
    borderRadius: 16,
    marginBottom: 20,
    padding: 12,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#6D28D9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarText: { color: "#fff", fontWeight: "bold" },
  userName: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  dateText: { color: "#A1A1AA", fontSize: 12 },
  postImage: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    marginBottom: 10,
  },
  postActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  actionBtn: {
    backgroundColor: "#2A2A2A",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  actionText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  postDescription: {
    color: "#D1D5DB",
    fontSize: 13,
    marginTop: 4,
  },
});
