import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";

const { height: SCREEN_H } = Dimensions.get("window");

export default function ApplicantProfileScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const applicantType = route.params?.applicantType;

  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [middle, setMiddle] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");

  return (
    <View style={styles.page}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Ionicons name="arrow-back" size={22} color="white" />
        </TouchableOpacity>
        <Text style={styles.topTitle}><Text style={styles.campusText}>CAMPUS</Text> Portal</Text>
        <Ionicons name="notifications-outline" size={20} color="white" />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>Create Applicant Account</Text>

          <Field label="First Name" value={first} setValue={setFirst} placeholder="Enter your first name" />
          <Field label="Last Name" value={last} setValue={setLast} placeholder="Enter your last name" />
          <Field label="Middle Name (Optional)" value={middle} setValue={setMiddle} placeholder="Enter your middle name" />
          <Field label="Birthdate" value={birthdate} setValue={setBirthdate} placeholder="dd/mm/yyyy" />
          <Field label="Mobile Number" value={mobile} setValue={setMobile} placeholder="Enter your mobile number" />
          <Field label="Address" value={address} setValue={setAddress} placeholder="Enter your complete address" />

          <TouchableOpacity
            style={styles.primaryBtn}
            activeOpacity={0.9}
            onPress={() => nav.navigate("DocumentCenter", { applicantType })}
          >
            <Text style={styles.primaryText}>Save Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={() => nav.goBack()} activeOpacity={0.9}>
            <Text style={styles.secondaryText}>Back</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function Field({
  label,
  value,
  setValue,
  placeholder,
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  placeholder: string;
}) {
  return (
    <View style={{ marginTop: 10 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={setValue}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#E5E7EB" },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    minHeight: SCREEN_H - 56,
  },
  topBar: {
    height: 56,
    backgroundColor: "#0B0F14",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },
  topTitle: { color: "white", fontWeight: "900" },
  campusText: { color: colors.primary },

  card: {
    backgroundColor: "#FFFFFF",
    margin: 14,
    borderRadius: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  title: { fontSize: 16, fontWeight: "600", color: "#111827", marginBottom: 12 },

  label: { fontSize: 12.5, fontWeight: "600", color: "#111827" },
  input: {
    marginTop: 6,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 12,
    color: "#111827",
  },

  primaryBtn: {
    marginTop: 16,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: { fontWeight: "600", color: "#111827" },

  secondaryBtn: {
    marginTop: 10,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: { fontWeight: "600", color: "#111827" },
});
