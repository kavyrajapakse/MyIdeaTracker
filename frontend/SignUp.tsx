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

export default function SignUp() {
  const [getFirstName, setFirstName] = React.useState("");
  const [getLastName, setLastName] = React.useState("");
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
            {/* <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>💡</Text>
            </View>
          </View> */}
            <Text style={styles.headerTitle}>Join IdeaVault</Text>
            <Text style={styles.headerSubtitle}>
              Start capturing your brilliant ideas
            </Text>
          </View>

          {/* Form Container */}
          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>First Name</Text>
              <TextInput
                placeholder="Enter First Name"
                style={styles.input}
                placeholderTextColor="#A0A0A0"
                onChangeText={setFirstName}
                value={getFirstName}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Last Name</Text>
              <TextInput
                placeholder="Enter Last Name"
                style={styles.input}
                placeholderTextColor="#A0A0A0"
                onChangeText={setLastName}
                value={getLastName}
              />
            </View>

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
                style={styles.saveButton}
                onPress={async () => {
                  // if (
                  //   !getFirstName ||
                  //   !getLastName ||
                  //   !getEmail ||
                  //   !getPassword
                  // ) {
                  //   Toast.show({
                  //     type: ALERT_TYPE.WARNING,
                  //     title: "Warning",
                  //     textBody: "Please Fill All the info",
                  //   });
                  //   return;
                  // }

                  let formData = new FormData();
                  formData.append("firstName", getFirstName);
                  formData.append("lastName", getLastName);
                  formData.append("email", getEmail);
                  formData.append("password", getPassword);

                  const response = await fetch(PUBLIC_URL + "/RegisterUser", {
                    method: "POST",
                    body: formData,
                  });
                  if (response.ok) {
                    const json = await response.json();
                    if (json.status) {
                      Toast.show({
                        type: ALERT_TYPE.SUCCESS,
                        title: "Success",
                        textBody: "Account Registration Successful!",
                      });

                      setFirstName("");
                      setLastName("");
                      setEmail("");
                      setPassword("");
                    } else {
                      Toast.show({
                        type: ALERT_TYPE.DANGER,
                        title: "Warning",
                        textBody: json.message,
                      });
                    }
                  } else {
                    Toast.show({
                      type: ALERT_TYPE.DANGER,
                      title: "Warning",
                      textBody: "Something Went Wrong",
                    });
                  }
                }}
              >
                <View style={styles.saveButtonGradient}>
                  <Text style={styles.saveButtonText}>Create Account</Text>
                </View>
              </Pressable>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Already have an account?
                <Text style={styles.footerLink}> Sign In</Text>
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
  logoContainer: {
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#047857",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#10B981",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  logoText: {
    fontSize: 32,
    color: "#FFFFFF",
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
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    gap: 16,
  },
  backButton: {
    flex: 0.4,
    backgroundColor: "#F3F4F6",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E5E7EB",
  },
  backButtonText: {
    color: "#6B7280",
    fontSize: 16,
    fontWeight: "600",
  },
  saveButton: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  saveButtonGradient: {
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
  saveButtonText: {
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
