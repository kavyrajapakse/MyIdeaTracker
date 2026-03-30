import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect } from "react";
import {
  Button,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  ALERT_TYPE,
  AlertNotificationRoot,
  Dialog,
  Toast,
} from "react-native-alert-notification";
import { SafeAreaView } from "react-native-safe-area-context";

const PUBLIC_URL = "https://quick-impala-briefly.ngrok-free.app/IdeaTracker";

export default function SignIn() {
  const [getEmail, setEmail] = React.useState("");
  const [getPassword, setPassword] = React.useState("");

  return (
    <AlertNotificationRoot>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header Section */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Welcome Back</Text>
            <Text style={styles.headerSubtitle}>
              Sign in to access your ideas
            </Text>
          </View>

          {/* Form Container */}
          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                placeholder="Enter Email"
                style={styles.input}
                placeholderTextColor="#A0A0A0"
                keyboardType="email-address"
                autoCapitalize="none"
                onChangeText={setEmail}
                value={getEmail}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                placeholder="Enter Password"
                style={styles.input}
                secureTextEntry
                placeholderTextColor="#A0A0A0"
                onChangeText={setPassword}
                value={getPassword}
              />
            </View>

            {/* Button Container */}
            <View style={styles.buttonContainer}>
              <Pressable
                style={styles.signInButton}
                onPress={async () => {
                  if (!getEmail || !getPassword) {
                    Toast.show({
                      type: ALERT_TYPE.WARNING,
                      title: "Warning",
                      textBody: "Please fill in all fields",
                    });
                    return;
                  }

                  let formData = new FormData();
                  formData.append("email", getEmail);
                  formData.append("password", getPassword);

                  try {
                    const response = await fetch(PUBLIC_URL + "/LoginUser", {
                      method: "POST",
                      body: formData,
                    });

                    if (response.ok) {
                      const json = await response.json();
                      if (json.status) {
                        const jsonValue = JSON.stringify({
                          email: json.email,
                          fname: json.fname,
                        });
                        try {
                          await AsyncStorage.setItem("loggedUser", jsonValue);
                        } catch (error) {
                          console.error("Error saving user data:", error);
                        }

                        Toast.show({
                          type: ALERT_TYPE.SUCCESS,
                          title: "Success",
                          textBody: "Login Successful!",
                        });

                        // Clear form
                        setEmail("");
                        setPassword("");

                        // Navigate to main app or handle successful login
                        // You can add navigation logic here
                      } else {
                        Toast.show({
                          type: ALERT_TYPE.DANGER,
                          title: "Error",
                          textBody: json.message || "Invalid credentials",
                        });
                      }
                    } else {
                      Toast.show({
                        type: ALERT_TYPE.DANGER,
                        title: "Error",
                        textBody: "Network error. Please try again.",
                      });
                    }
                  } catch (error) {
                    Toast.show({
                      type: ALERT_TYPE.DANGER,
                      title: "Error",
                      textBody: "Something went wrong. Please try again.",
                    });
                  }
                }}
              >
                <View style={styles.signInButtonGradient}>
                  <Text style={styles.signInButtonText}>Sign In</Text>
                </View>
              </Pressable>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Don't have an account?
                <Text style={styles.footerLink}> Sign Up</Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </AlertNotificationRoot>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F0FDF4",
  },
  container: {
    flex: 1,
    backgroundColor: "#F0FDF4",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    minHeight: "100%",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
    width: "100%",
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 32,
    color: "#1F2937",
    fontWeight: "800",
    marginBottom: 8,
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "400",
    textAlign: "center",
  },
  formContainer: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 32,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    width: "100%",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: "#F9FAFB",
    color: "#1F2937",
    fontWeight: "500",
  },
  buttonContainer: {
    marginTop: 25,
  },
  signInButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  signInButtonGradient: {
    backgroundColor: "#589981",
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    shadowColor: "#10B981",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  signInButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    marginTop: 32,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
  footerLink: {
    color: "#10B981",
    fontWeight: "600",
  },
});
