import { useNavigation } from "@react-navigation/native";
import { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { UserContext } from "../context/UserContext";
import Header from "../components/Header";

export default function HomeScreen() {
  const navigation = useNavigation();
  const { user } = useContext(UserContext);

  // 👉 Plus tard : ces données viendront de Firebase
  const dailyChallenge = {
    title: "Capture Your Reality",
    description:
      "One photo. No filters. No retakes. Show us your real moment today.",
    date: new Date(),
  };

  const formattedDate = dailyChallenge.date.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <ScrollView style={styles.container}>
      <Header
        title="OneShot"
        rightContent={
          user ? (
            <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
              <Text style={styles.profileIcon}>👤</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>
          )
        }
      />

      {/* DAILY CHALLENGE BOX */}
      <View style={styles.challengeBox}>
        <Text style={styles.dateText}>{formattedDate}</Text>

        <Text style={styles.challengeLabel}>DAILY CHALLENGE</Text>

        <Text style={styles.challengeTitle}>
          {dailyChallenge.title}
        </Text>

        <Text style={styles.challengeDescription}>
          {dailyChallenge.description}
        </Text>

        <TouchableOpacity
          style={styles.takeShotButton}
          onPress={() =>
            user
              ? navigation.navigate("TakePhoto")
              : navigation.navigate("Login")
          }
        >
          <Text style={styles.takeShotText}>📸 Take the Shot</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F0F0F",
  },

  profileIcon: {
    fontSize: 22,
    color: "#fff",
  },

  loginText: {
    color: "#A78BFA",
    fontWeight: "600",
  },

  challengeBox: {
    margin: 20,
    padding: 25,
    backgroundColor: "#1A1A1A",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#4C1D95",
    alignItems: "center",
  },

  dateText: {
    color: "#A78BFA",
    fontSize: 14,
    marginBottom: 10,
  },

  challengeLabel: {
    color: "#C4B5FD",
    fontSize: 12,
    letterSpacing: 2,
    marginBottom: 8,
  },

  challengeTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 12,
  },

  challengeDescription: {
    fontSize: 15,
    color: "#D1D5DB",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 25,
  },

  takeShotButton: {
    backgroundColor: "#6D28D9",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    marginBottom: 12,
  },

  takeShotText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  checkShotButton: {
    borderWidth: 1,
    borderColor: "#6D28D9",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
  },

  checkShotText: {
    color: "#C4B5FD",
    fontSize: 14,
    fontWeight: "600",
  },
});
