// App.js
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { UserProvider } from "./src/context/UserContext";
import SplashScreen from "./src/screens/SplashScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import MainTabNavigator from "./src/navigation/MainTabNavigator";
import TakePhotoScreen from "./src/screens/CameraScreen";
import EditProfileScreen from "./src/screens/EditProfileScreen"; 

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />

          {/* Tabs */}
          <Stack.Screen name="Main" component={MainTabNavigator} />

          {/* Camera */}
          <Stack.Screen
            name="TakePhoto"
            component={TakePhotoScreen}
            options={{ headerShown: true, title: "Take Your Shot" }}
          />

          {/* ✅ EDIT PROFILE */}
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{ headerShown: true, title: "Edit Profile" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
}
