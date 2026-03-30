import React, { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";
import {
  ALERT_TYPE,
  AlertNotificationRoot,
  Dialog,
  Toast,
} from "react-native-alert-notification";
import AsyncStorage from "@react-native-async-storage/async-storage";

type User = {
  email: string;
  fname: string;
};

const PUBLIC_URL = "https://quick-impala-briefly.ngrok-free.app/IdeaTracker";

export default function AddNewEntry() {
  const [image, setImage] = useState<string | null>(null);

  const [selectedRating, setSelectedRating] = useState("");
  const [getRatings, setRatings] = React.useState<
    { id: number; num: string }[]
  >([]);

  const [getTitle, setTitle] = React.useState("");
  const [getContent, setContent] = React.useState("");

  const [user, setUser] = useState<User | null>(null);

  const fetchUserData = async () => {
    try {
      const user = await AsyncStorage.getItem("loggedUser");
      if (user) {
        setUser(JSON.parse(user));
      }
      // } else {
      //   setUser(null);
      //   navigation.navigate("Login");
      // }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    const loadRatings = async () => {
      const response = await fetch(PUBLIC_URL + "/loadRatings");
      if (response.ok) {
        const json = await response.json();
        setRatings(json);
      } else {
        console.error("error loading");
      }
    };

    loadRatings();
  }, []);

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <AlertNotificationRoot>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>{user?.fname}! Ready to Write?</Text>
          <Text style={styles.header}>Add New Idea</Text>

          {/* Title Section */}
          <View style={styles.section}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter idea title"
              placeholderTextColor="#9CA3AF"
              onChangeText={setTitle}
              value={getTitle}
            />
          </View>

          {/* Content Section */}
          <View style={styles.section}>
            <Text style={styles.label}>Content</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe your idea"
              placeholderTextColor="#9CA3AF"
              multiline
              textAlignVertical="top"
              onChangeText={setContent}
              value={getContent}
            />
          </View>

          {/* Image Section */}
          <View style={styles.section}>
            <Text style={styles.label}>Add Image</Text>
            <Pressable
              style={[styles.input, styles.imagePickerButton]}
              onPress={pickImage}
            >
              <Text style={styles.imagePickerText}>
                {image ? "Change Image" : "📷 Choose Image"}
              </Text>
            </Pressable>
            {image && (
              <View style={styles.imageContainer}>
                <Image source={{ uri: image }} style={styles.preview} />
              </View>
            )}
          </View>

          {/* Rating Section */}
          <View style={styles.section}>
            <Text style={styles.label}>Rating</Text>
            <View style={[styles.input, styles.pickerContainer]}>
              <Picker
                selectedValue={selectedRating}
                onValueChange={(itemValue) => setSelectedRating(itemValue)}
                style={styles.picker}
              >
                <Picker.Item label="Select Rating" value="" color="#9CA3AF" />
                {getRatings.map((rating) => (
                  <Picker.Item
                    key={rating.id}
                    label={rating.num}
                    value={rating.num}
                  />
                ))}
              </Picker>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonRow}>
            <Pressable
              onPress={() => {
                setTitle("");
                setContent("");
                setSelectedRating("");
                setImage(null);
              }}
              style={[styles.button, styles.cancelButton]}
            >
              <Text style={styles.buttonText}>Clear</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.saveButton]}
              onPress={async () => {
                if (
                  !getTitle ||
                  !getContent ||
                  !image == null ||
                  !selectedRating
                ) {
                  Toast.show({
                    type: ALERT_TYPE.WARNING,
                    title: "Warning",
                    textBody: "Please Fill All the info",
                  });
                  return;
                }

                let formData = new FormData();
                formData.append("title", getTitle);
                formData.append("content", getContent);
                formData.append("rating", selectedRating);

                if (image) {
                  formData.append("sketch", {
                    uri: image,
                    name: "sketch.jpg",
                    type: "image/jpg",
                  } as any);
                }

                const response = await fetch(PUBLIC_URL + "/AddEntry", {
                  method: "POST",
                  body: formData,
                  headers: {
                    "Content-Type": "multipart/form-data",
                  },
                });

                if (response.ok) {
                  Toast.show({
                    type: ALERT_TYPE.SUCCESS,
                    title: "Success",
                    textBody: "New Idea Added!",
                  });
                  setTitle("");
                  setContent("");
                  setImage(null);
                  setSelectedRating("");
                } else {
                  Toast.show({
                    type: ALERT_TYPE.DANGER,
                    title: "Warning",
                    textBody: "Something Went Wrong",
                  });
                }
              }}
            >
              <Text style={styles.buttonText}>Save Idea</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </AlertNotificationRoot>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0FDF4", // soft mint background
  },
  scrollContent: {
    flexGrow: 1,
  },
  formContainer: {
    padding: 24,
    paddingTop: 40,
  },
  sectionTitle: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    color: "#1F2937",
    marginBottom: 2,
  },
  header: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 32,
    textAlign: "center",
    color: "#1F2937",
    letterSpacing: -0.5,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#374151",
    letterSpacing: 0.2,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 10,
    backgroundColor: "#FFFFFF",
    fontSize: 16,
    color: "#1F2937",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  textArea: {
    height: 100,
    paddingTop: 10,
  },
  imagePickerButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 50,
    borderStyle: "dashed",
    borderWidth: 2,
    borderColor: "#9CA3AF",
    backgroundColor: "#F9FAFB",
  },
  imagePickerText: {
    color: "#6B7280",
    fontSize: 16,
    fontWeight: "500",
  },
  imageContainer: {
    marginTop: 16,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  preview: {
    width: "100%",
    height: 100,
    resizeMode: "cover",
  },
  pickerContainer: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  picker: {
    height: 55,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cancelButton: {
    backgroundColor: "#6B7280",
  },
  saveButton: {
    backgroundColor: "#10B981",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
    letterSpacing: 0.3,
  },
});
