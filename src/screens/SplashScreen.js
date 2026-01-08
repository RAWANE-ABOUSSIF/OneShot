import { useNavigation } from "@react-navigation/native";
import { useContext, useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { UserContext } from "../context/UserContext";

export default function SplashScreen() {
  const navigation = useNavigation();
  const { user, loading } = useContext(UserContext);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        if (user) {
          navigation.replace("Home");
        } else {
          navigation.replace("Login");
        }
      }, 2000); // 2 secondes

      return () => clearTimeout(timer);
    }
  }, [navigation, user, loading]);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/icons/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>OneShot</Text>
      </View>

      <Text style={styles.subtitle}>Capture the moment</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F0F0F", // noir doux
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 60,
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 110,
    height: 110,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 1.5,
  },
  subtitle: {
    fontSize: 14,
    color: "#A78BFA", // violet doux
    letterSpacing: 1,
  },
});
