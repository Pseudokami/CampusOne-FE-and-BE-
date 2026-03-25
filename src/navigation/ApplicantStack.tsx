import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SelectLevelScreen from "../screens/auth/SelectLevelScreen";
import ApplicantTypeScreen from "../screens/auth/ApplicantTypeScreen";
import ApplicantCreateAccountScreen from "../screens/applicant/ApplicantCreateAccountScreen";
import ApplicantProfileScreen from "../screens/applicant/ApplicantProfileScreen";
import DocumentCenterScreen from "../screens/applicant/DocumentCenterScreen";
import AdmissionResultScreen from "../screens/applicant/AdmissionResultScreen";

export type ApplicantStackParamList = {
  SelectLevel: undefined;
  ApplicantType: { schoolLevel: string };
  CreateAccount: { applicantType: "Freshman" | "Transferee" | "Shiftee" | "Returnee"; schoolLevel: string };
  Profile: { applicantType: "Freshman" | "Transferee" | "Shiftee" | "Returnee" };
  DocumentCenter: { applicantType: "Freshman" | "Transferee" | "Shiftee" | "Returnee" };
  AdmissionResult: { applicantType: "Freshman" | "Transferee" | "Shiftee" | "Returnee" };
};

const Stack = createNativeStackNavigator<ApplicantStackParamList>();

export default function ApplicantStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SelectLevel" component={SelectLevelScreen} />
      <Stack.Screen name="ApplicantType" component={ApplicantTypeScreen} />
      <Stack.Screen name="CreateAccount" component={ApplicantCreateAccountScreen} />
      <Stack.Screen name="Profile" component={ApplicantProfileScreen} />
      <Stack.Screen name="DocumentCenter" component={DocumentCenterScreen} />
      <Stack.Screen name="AdmissionResult" component={AdmissionResultScreen} />
    </Stack.Navigator>
  );
}
