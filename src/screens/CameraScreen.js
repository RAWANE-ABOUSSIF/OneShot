import React, { useRef, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function CameraScreen() {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Camera access required</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={styles.buttonText}>Grant permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    try {
      if (!cameraRef.current) return;

      const result = await cameraRef.current.takePictureAsync({
        quality: 0.7,
        base64: true,
      });

      setPhoto(result);
    } catch (err) {
      Alert.alert("Camera error", err.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      {!photo ? (
        <>
          <CameraView ref={cameraRef} style={{ flex: 1 }} facing="back" />

          <TouchableOpacity style={styles.capture} onPress={takePhoto}>
            <Text style={styles.captureText}>●</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Image source={{ uri: photo.uri }} style={{ flex: 1 }} />

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => setPhoto(null)}
            >
              <Text style={styles.actionText}>Retake</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, styles.primary]}
              onPress={() => Alert.alert("Saved", "Photo ready to upload")}
            >
              <Text style={styles.actionText}>Use Photo</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  text: {
    color: "#fff",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#6D28D9",
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  capture: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#fff",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  captureText: {
    fontSize: 40,
    color: "#6D28D9",
  },
  actions: {
    position: "absolute",
    bottom: 30,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
  },
  actionBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#333",
    borderRadius: 10,
  },
  primary: {
    backgroundColor: "#6D28D9",
  },
  actionText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
