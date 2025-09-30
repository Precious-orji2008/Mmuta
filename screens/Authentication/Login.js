import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import colors from "../../components/colors";

export const Login = ({ navigation }) => {
  const [role, setRole] = useState("parent"); // default role

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Logo / Brand */}
      <View style={styles.brandBox}>
        <Text style={styles.brandText}>Mmuta</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Enter your email and password to access your account.</Text>

      {/* Role Selection */}
      <View style={styles.radioGroup}>
        <TouchableOpacity style={styles.radioOption} onPress={() => setRole("parent")}>
          <View style={styles.radioCircle}>
            {role === "parent" && <View style={styles.radioDot} />}
          </View>
          <Text style={styles.radioLabel}>Parent</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.radioOption} onPress={() => setRole("teacher")}>
          <View style={styles.radioCircle}>
            {role === "teacher" && <View style={styles.radioDot} />}
          </View>
          <Text style={styles.radioLabel}>Teacher</Text>
        </TouchableOpacity>
      </View>

      {/* Email */}
      <TextInput
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
      />

      {/* Password */}
      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
      />

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitBtn} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>

      {/* OR Login with */}
      <View style={styles.socialBox}>
        <TouchableOpacity style={styles.socialBtn}>
          <Text> Apple</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Text>G Google</Text>
        </TouchableOpacity>
      </View>

      {/* Footer Links */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Dont Have an Account?{" "}
          <Text style={styles.link} onPress={() => navigation.navigate("SignUp")}>
            Sing Up
          </Text>
        </Text>
        <Text style={styles.link}>Terms & Conditions</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.backgroundColor,
    padding: 20,
  },
  brandBox: {
    marginBottom: 20,
    padding: 10,
    borderWidth: 1,
    borderRadius: 20,
    borderColor: colors.border,
  },
  brandText: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.textPrimary ,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subtitle: {
    color: colors.textSecondary,
    marginBottom: 24,
    textAlign: "center",
  },
  radioGroup: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 20,
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.borderLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  radioDot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: colors.buttonPrimary,
  },
  radioLabel: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  input: {
    width: "100%",
    backgroundColor: colors.inputBackground,
    color: colors.text,
    borderRadius: 20,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  submitBtn: {
    backgroundColor: colors.buttonPrimary,
    borderRadius: 20,
    padding: 16,
    width: "100%",
    alignItems: "center",
    marginBottom: 16,
  },
  submitText: {
    fontWeight: "bold",
    color: colors.buttonText,
  },
  socialBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 20,
  },
  socialBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  footerText: {
    color: "#666",
  },
  link: {
    color: colors.textLink,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
